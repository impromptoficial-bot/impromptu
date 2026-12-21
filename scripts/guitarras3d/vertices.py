# Blender: importa un modelo glTF y guarda sus vértices en coordenadas de la escena de Impromptu
# (aplicando la matriz de alineación que usa la app). Uso: blender -b --factory-startup --python vertices.py -- <gltf> <id> <salida.npy> <matrices.json> [ocultar...]
import bpy, sys, json, numpy as np
args = sys.argv[sys.argv.index('--') + 1:]
ruta, ident, salida, mats = args[:4]
ocultar = args[4:]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=ruta)
M = np.array(json.load(open(mats))[ident]).reshape(4, 4).T  # three.js guarda por columnas
deps = bpy.context.evaluated_depsgraph_get()
todos = []
for ob in bpy.context.scene.objects:
    if ob.type != 'MESH' or any(o in ob.name for o in ocultar):
        continue
    ev = ob.evaluated_get(deps)
    me = ev.to_mesh()
    n = len(me.vertices)
    co = np.empty(n * 3); me.vertices.foreach_get('co', co); co = co.reshape(n, 3)
    W = np.array(ob.matrix_world)
    b = co @ W[:3, :3].T + W[:3, 3]
    g = np.stack([b[:, 0], b[:, 2], -b[:, 1]], 1)  # Blender (Z arriba) → glTF (Y arriba)
    s = g @ M[:3, :3].T + M[:3, 3]
    todos.append(s)
    print('malla', ob.name, n)
    ev.to_mesh_clear()
pts = np.concatenate(todos)
np.save(salida, pts)
print('vértices', len(pts), 'min', pts.min(0), 'max', pts.max(0))
