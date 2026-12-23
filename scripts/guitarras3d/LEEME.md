# Calibrar las guitarras 3D

Las guitarras descargadas (P25) traen cada una su escala y su giro. La alineación automática
(`packages/render/src/guitarra3d/alinear.ts`) las deja cerca, pero no exactas. Por eso, a
mano, se mide cada modelo y el resultado va en `calibre` de `modelos.ts`. Así las notas caen
justo en su traste y su cuerda.

1. Sacar de la app la matriz de alineación de cada modelo. Hay que abrir el estudio con
   `globalThis.__medirGuitarra = {}` antes de cargar la página y, cuando el modelo carga, leer
   `globalThis.__medirGuitarra` y guardarlo como `matrices.json`.
2. Con Blender (`D:\Herramientas\blender-5.2.4-windows-x64\blender.exe`), guardar los vértices
   en coordenadas de la escena:
   `blender -b --factory-startup --python vertices.py -- <scene.gltf> <id> <id>.npy matrices.json [piezas ocultas]`
3. `trastes3d.py <id> 0.03 0.6` agrupa los extremos de cada alambre en los dos bordes del mástil.
   Esos números van en `calib.py`, que da la cejuela, el giro, la escala y los anchos. Un modelo
   sin alambres sueltos (la Azul) se mide por los puntos del diapasón con `azul.py`.
4. Comprobar con `globalThis.__camaraGuitarra = { pos, mira, arriba, guias: true, sinNotas: true }`
   desde arriba: los puntos rojos tienen que caer sobre los alambres.

Medido el 2026-12-20: los errores máximos fueron de 3,2 mm (Negra), 2,7 mm (Roja) y 1,2 mm (Azul).

Después de `hornear.py`, correr `cuerdas.py <carpeta del modelo>` (la Negra con `--subir 0.0045`): quita las
cuerdas del modelo y anota sus puntas y alturas; las dibuja la app. Hecho en las tres el 2026-12-22.
