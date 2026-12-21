"""
Deja una guitarra 3D lista para Impromptu (2026-12-20, pedido de Jacobo: "mejora el modelo" y
"coloca puntos para saber dónde están los trastes"). Escribe `guitarra.gltf` junto a `scene.gltf`:
  - un nodo raíz `Impromptu_guitarra` con la matriz que la acomoda: cejuela en el origen, mástil
    sobre +x, cara hacia +y, escala real de 0,648 m (alineación de la app + calibración medida);
  - puntos de referencia (nodos vacíos): `Impromptu_traste_00` (cejuela) a `_22` sobre el eje
    del mástil, a la altura de las cuerdas, y los bordes del diapasón en la cejuela y en el
    traste 12 (`Impromptu_borde_00_agudo`, `_00_grave`, `_12_agudo`, `_12_grave`);
  - quita las piezas pedidas (la versión gastada de la Negra);
  - opcional: herrajes cromados (rugosidad baja donde la textura dice metal).
No toca la geometría ni los demás archivos: `scene.gltf` queda como vino, para volver a medir.
Uso: python hornear.py <carpeta del modelo> <id> <matrices.json> <calibre.json> [--quitar NODO]... [--cromo]
"""
import json, math, sys, os

carpeta, ident, ruta_mats, ruta_cal = sys.argv[1:5]
resto = sys.argv[5:]
quitar = [resto[i + 1] for i, a in enumerate(resto) if a == '--quitar']
cromo = '--cromo' in resto

ESCALA = 0.648
def traste_x(f): return ESCALA * (1 - 2 ** (-f / 12))

def mul(a, b):  # matrices 4x4 por filas
    return [[sum(a[i][k] * b[k][j] for k in range(4)) for j in range(4)] for i in range(4)]
def tras(x, y, z): return [[1, 0, 0, x], [0, 1, 0, y], [0, 0, 1, z], [0, 0, 0, 1]]
def esc(k): return [[k, 0, 0, 0], [0, k, 0, 0], [0, 0, k, 0], [0, 0, 0, 1]]
def rot_y(a):
    c, s = math.cos(a), math.sin(a)
    return [[c, 0, s, 0], [0, 1, 0, 0], [-s, 0, c, 0], [0, 0, 0, 1]]

e = json.load(open(ruta_mats))[ident]  # three.js: por columnas
M = [[e[j * 4 + i] for j in range(4)] for i in range(4)]
cal = json.load(open(ruta_cal))[ident]
k = ESCALA / cal['escala']
C = mul(mul(mul(tras(0, 0.004 * (1 - k), 0), esc(k)), rot_y(cal['giro'])),
        tras(-cal['cejuela'][0], 0, -cal['cejuela'][1]))
F = mul(C, M)

g = json.load(open(os.path.join(carpeta, 'scene.gltf'), encoding='utf-8'))
nodos = g['nodes']
for nombre in quitar:
    for n in nodos:
        if 'children' in n:
            n['children'] = [c for c in n['children'] if nodos[c].get('name') != nombre]
escena = g['scenes'][g.get('scene', 0)]
raiz = len(nodos)
nodos.append({'name': 'Impromptu_guitarra', 'matrix': [F[i][j] for j in range(4) for i in range(4)],
              'children': list(escena['nodes'])})
refs = []
def punto(nombre, x, y, z):
    nodos.append({'name': nombre, 'translation': [round(x, 6), round(y, 6), round(z, 6)]})
    refs.append(len(nodos) - 1)
for f in range(23):
    punto(f'Impromptu_traste_{f:02d}', traste_x(f), 0.004, 0)
w0, w12 = cal['anchos'][0] * k, cal['anchos'][1] * k
for nombre, x, w in (('00', 0, w0), ('12', traste_x(12), w12)):
    punto(f'Impromptu_borde_{nombre}_agudo', x, 0.004, w / 2)
    punto(f'Impromptu_borde_{nombre}_grave', x, 0.004, -w / 2)
nodos.append({'name': 'Impromptu_referencias', 'children': refs})
escena['nodes'] = [raiz, len(nodos) - 1]

if cromo:
    from PIL import Image
    hechas = set()
    for mat in g['materials']:
        pbr = mat.get('pbrMetallicRoughness', {})
        mr = pbr.get('metallicRoughnessTexture')
        if not mr: continue
        fuente = g['textures'][mr['index']]['source']
        pbr.pop('roughnessFactor', None)
        if fuente in hechas: continue
        hechas.add(fuente)
        img = g['images'][fuente]
        orig = os.path.join(carpeta, img['uri'])
        nueva = img['uri'].replace('.png', '_cromo.png')
        im = Image.open(orig).convert('RGB')
        px = im.load()
        for yy in range(im.height):
            for xx in range(im.width):
                r, gg, b = px[xx, yy]
                if b > 128: px[xx, yy] = (r, 64, b)  # metal: rugosidad 0,25 (cromo)
        im.save(os.path.join(carpeta, nueva))
        img['uri'] = nueva

g.setdefault('extras', {})['impromptu'] = {'calibre': cal, 'escala': ESCALA}
json.dump(g, open(os.path.join(carpeta, 'guitarra.gltf'), 'w', encoding='utf-8'), ensure_ascii=False)
print('listo', ident, 'k', round(k, 4))
