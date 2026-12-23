"""
Quita de `guitarra.gltf` las cuerdas del modelo y deja anotado por dónde pasa cada una
(2026-12-22). Las de la Negra eran tubos de 3 mm (una cuerda real tiene de 0,25 a 1,2 mm) y se
veían de plástico, y en las tres guitarras cruzaban el diapasón en diagonal (hasta 6 mm): la app
dibuja las suyas con su calibre, justo donde caen las notas, y toma de aquí la altura y las puntas.
  - Se corre después de `hornear.py`, sobre su salida. Si ya se corrió, no hace nada.
  - Escribe `sin-cuerdas-<n>.bin` (los triángulos que quedan). `scene.bin` y `scene.gltf` no se tocan.
  - Puntos: `Impromptu_cuerda_<n>_<k>`, n = 1 (la más aguda) a 6, k desde la clavija al puente.
  - `--subir`: metros que sube la punta de la clavija. En la Negra (0.0045) el tubo gordo iba medio
    enterrado en la pala y la cuerda fina desaparecía dentro de la madera.
Uso: python cuerdas.py <carpeta del modelo> [--subir 0.0045]      (necesita numpy y scipy)
"""
import json, os, sys
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

carpeta = sys.argv[1]
subir = float(sys.argv[3]) if sys.argv[2:3] == ['--subir'] else 0
ruta = os.path.join(carpeta, 'guitarra.gltf')
g = json.load(open(ruta, encoding='utf-8'))
if any(n.get('name', '').startswith('Impromptu_cuerda_') for n in g['nodes']):
    sys.exit('ya estaba hecho')
bufs = [open(os.path.join(carpeta, b['uri']), 'rb').read() for b in g['buffers']]


def leer(i, tipo, n):
    a = g['accessors'][i]
    v = g['bufferViews'][a['bufferView']]
    o = v.get('byteOffset', 0) + a.get('byteOffset', 0)
    paso = v.get('byteStride', 4 * n)
    return np.ndarray((a['count'], n), tipo, bufs[v['buffer']], o, (paso, 4)).copy()


def matriz(n):
    if 'matrix' in n:
        return np.array(n['matrix'], float).reshape(4, 4).T
    m = np.eye(4)
    if 'rotation' in n:
        x, y, z, w = n['rotation']
        m[:3, :3] = [
            [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
            [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
            [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)],
        ]
    m[:3, :3] = m[:3, :3] @ np.diag(n.get('scale', [1, 1, 1]))
    m[:3, 3] = n.get('translation', [0, 0, 0])
    return m


cuerdas = []
nuevos = {}


def recorrer(i, padre):
    n = g['nodes'][i]
    m = padre @ matriz(n)
    for pr in g['meshes'][n['mesh']]['primitives'] if 'mesh' in n else []:
        pos = leer(pr['attributes']['POSITION'], '<f4', 3)
        idx = leer(pr['indices'], '<u4', 1).ravel()
        w = pos @ m[:3, :3].T + m[:3, 3]
        # Piezas sueltas de la malla: vértices unidos por triángulos (soldando los repetidos).
        _, suelda = np.unique(np.round(pos, 5), axis=0, return_inverse=True)
        suelda = suelda.ravel()
        t = suelda[idx].reshape(-1, 3)
        e = np.vstack([t[:, :2], t[:, 1:]])
        k = suelda.max() + 1
        total, pieza = connected_components(
            coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(k, k)), directed=False
        )
        pieza = pieza[suelda]
        fuera = []
        for q in range(total):
            v = w[pieza == q]
            tam = v.max(0) - v.min(0)
            if tam[0] > 0.6 and tam[2] < 0.03 and tam[1] < 0.04:  # de la cejuela al puente
                fuera.append(q)
                v = np.unique(np.round(v, 5), axis=0)
                v = v[np.argsort(v[:, 0])]
                cortes = np.where(np.diff(v[:, 0]) > 0.004)[0] + 1
                puntos = [x.mean(0) for x in np.split(v, cortes)]
                # La Azul trae la tercera cuerda dos veces: se quitan ambas y se anota una.
                if not any(abs(c[0] - puntos[0]).max() < 0.002 for c in cuerdas):
                    cuerdas.append(puntos)
        if len(fuera) == total:  # la malla era solo cuerdas: se va entera
            del n['mesh']
        elif fuera:
            queda = idx.reshape(-1, 3)[~np.isin(pieza[idx].reshape(-1, 3)[:, 0], fuera)]
            datos = queda.astype('<u4').tobytes()
            nombre = f'sin-cuerdas-{len(nuevos)}.bin'
            nuevos[nombre] = datos
            g['buffers'].append({'uri': nombre, 'byteLength': len(datos)})
            g['bufferViews'].append(
                {'buffer': len(g['buffers']) - 1, 'byteLength': len(datos), 'target': 34963}
            )
            g['accessors'].append(
                {'bufferView': len(g['bufferViews']) - 1, 'componentType': 5125,
                 'count': int(queda.size), 'type': 'SCALAR'}
            )
            pr['indices'] = len(g['accessors']) - 1
    for h in n.get('children', []):
        recorrer(h, m)


for i in g['scenes'][0]['nodes']:
    recorrer(i, np.eye(4))
if len(cuerdas) != 6:
    for c in cuerdas:
        print([[round(float(x), 4) for x in p] for p in c][:6], len(c))
    sys.exit(f'esperaba 6 cuerdas y encontré {len(cuerdas)}: no se escribió nada')
cuerdas.sort(key=lambda c: -c[-1][2])  # la 1 (aguda) está en +z
refs = next(n for n in g['nodes'] if n.get('name') == 'Impromptu_referencias')
for s, puntos in enumerate(cuerdas, 1):
    print(s, [[round(float(x), 4) for x in p] for p in puntos])
    puntos[0] = puntos[0] + np.array([0, subir, 0])
    for k, p in enumerate(puntos):
        g['nodes'].append(
            {'name': f'Impromptu_cuerda_{s}_{k}', 'translation': [round(float(x), 5) for x in p]}
        )
        refs['children'].append(len(g['nodes']) - 1)
for nombre, datos in nuevos.items():
    open(os.path.join(carpeta, nombre), 'wb').write(datos)
json.dump(g, open(ruta, 'w', encoding='utf-8'), ensure_ascii=False)
