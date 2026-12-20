# Graph Report - impromptu  (2026-12-20)

## Corpus Check
- 357 files · ~232,229 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 246 file(s) not represented in the graph (top: .flac 175, .css 38, .xml 8)

## Summary
- 3471 nodes · 8369 edges · 204 communities (144 shown, 60 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 176 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e64432c2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ui/src/index.ts
- separar/worker.ts
- dependencies
- package.json
- ui/package.json
- catalog
- with
- compilerOptions
- Funciones por bloque
- practice/package.json
- ARQUITECTURA — Impromptu
- tasks
- ROADMAP — Impromptu
- audio/package.json
- core/src/index.ts
- media/package.json
- midi/package.json
- render/package.json
- transcribe/src/index.ts
- Visualizer
- Celular.tsx
- VERIFICACIONES — antes de decir "listo"
- pages.yml
- web/tsconfig.json
- practice/tsconfig.json
- ui/tsconfig.json
- Cómo empezar (para Jacobo)
- HERRAMIENTAS — Graphify, plugins y skills
- INVESTIGACIÓN — hallazgos iniciales (noviembre de 2026)
- AGENTS.md — Impromptu
- Teclado.kt
- vercel.json
- midi/src/index.ts
- audio/tsconfig.json
- core/tsconfig.json
- export/tsconfig.json
- media/tsconfig.json
- midi/tsconfig.json
- render/tsconfig.json
- .prettierrc.json
- .claude/CLAUDE.md
- LogoIntro.tsx
- audio/README.md
- export/README.md
- media/README.md
- midi/README.md
- render/README.md
- desktop/README.md
- PiezaPantalla.kt
- Estudio.tsx
- export/src/export.ts
- align.ts
- SettingsPanel.tsx
- transcribe/package.json
- transcribe/README.md
- import.ts
- NoteEvent
- Nota
- keyboard-layout.ts
- core/package.json
- desktop/package.json
- build
- notation/package.json
- Paquetes.kt
- mobile/package.json
- CLAUDE.md — Impromptu (léelo SIEMPRE al empezar)
- DESIGN — Identidad de Impromptu
- LICENCIAS — qué se puede usar
- impromptu
- scripts
- EstiloNota.kt
- Flujos principales
- visualizer.ts
- notation/src/index.ts
- main.cts
- MainActivity.kt
- Transkun.kt
- MicrofonoPantalla.kt
- compilerOptions
- Estado
- .renderFrame
- Secuencia
- DECISIONES (ADRs)
- Transkun.kt
- compilerOptions
- Piano
- transcribe/tsconfig.json
- createNoteEvent
- Renderizador
- notation/tsconfig.json
- dev.mjs
- EstiloNota
- estilos-nota.ts
- InicioPantalla.kt
- web/vite.config.ts
- musicxml.ts
- AudioEngine
- LivePlayer
- transkun/worker.ts
- Transport
- Button
- Sintes
- export/package.json
- actualizar.cts
- fingering.ts
- Pieza
- Plantilla
- Landing.tsx
- colores.ts
- MuestrasTest.kt
- instrumentos.ts
- video.ts
- ColaPanel.kt
- TranskunTest.kt
- PiezaPantalla.kt
- nube.ts
- ScoreTab.tsx
- Conversiones
- demos-midi.mjs
- edit.ts
- PiezasViejasTest.kt
- audio/src/index.ts
- main.ts
- CopiarModelos
- piano.mjs
- Teclado.kt
- Nube
- transcribeStore.ts
- @playwright/test
- web/vite.config.ts
- Nube.kt
- BasicPitch
- liveMic.ts
- Guitarra3D
- ActualizadorTest.kt
- web/package.json
- Error: Impromptu se cierra en la cola de conversiones (índice -1)
- AvanceSuave
- .normalizar
- Sampler
- ExportarPantalla.kt
- DetectorBateria
- guitarra3d/index.ts
- scripts
- geometria.ts
- Sintes
- Icono
- Icono
- alinear.ts
- ref_node_fs
- bateria.ts
- Etapa
- muestras.mjs
- .asignar
- practice.test.ts
- scene.test.ts
- .alinearModelo
- Impromptu
- HojaVideo.kt
- Puente
- Separador.kt
- @impromptu/core@workspace:*
- @impromptu/export@workspace:*
- Lo que queda (resumen al 2026-11-17)
- @impromptu/notation@workspace:*
- @impromptu/practice@workspace:*
- @impromptu/transcribe@workspace:*
- @impromptu/ui@workspace:*
- react-dom
- LEEME.md
- Exportador.kt
- ExportarPantalla.kt
- Decodificar.kt
- WaitMode
- plan.ts

## God Nodes (most connected - your core abstractions)
1. `Visualizer` - 66 edges
2. `createNoteEvent()` - 62 edges
3. `Take` - 56 edges
4. `Estudio()` - 55 edges
5. `useStudio` - 52 edges
6. `NoteEvent` - 51 edges
7. `Button()` - 49 edges
8. `Nota` - 48 edges
9. `createTrack()` - 43 edges
10. `createTake()` - 40 edges

## Surprising Connections (you probably didn't know these)
- `2026-12-20 · Cuenta y nube (Supabase) y piano "estudio" (pedido 69)` --references--> `NubeTest`  [INFERRED]
  docs/BITACORA.md → apps/mobile/app/src/test/java/com/mamutherd/impromptu/NubeTest.kt
- `2026-12-20 · Compilar 0.2.0 y comprobar que no se pierdan las grabaciones del celular` --references--> `PiezasViejasTest`  [INFERRED]
  docs/BITACORA.md → apps/mobile/app/src/test/java/com/mamutherd/impromptu/PiezasViejasTest.kt
- `2026-11-17 · Fase 5 · Audio a notas` --references--> `transcribe()`  [INFERRED]
  docs/BITACORA.md → packages/transcribe/src/transcribe.ts
- `2026-12-20 · Release v0.2.0 en GitHub, actualizador, piano solo cuando se usa y cámara de guitarra tipo Whammy` --references--> `ActualizadorTest`  [INFERRED]
  docs/BITACORA.md → apps/mobile/app/src/test/java/com/mamutherd/impromptu/ActualizadorTest.kt
- `Lo que dijo Jacobo al probar la app nativa (2026-11-18)` --references--> `GrupoTest`  [INFERRED]
  docs/PENDIENTES.md → apps/mobile/app/src/test/java/com/mamutherd/impromptu/GrupoTest.kt

## Import Cycles
- None detected.

## Communities (204 total, 60 thin omitted)

### Community 0 - "ui/src/index.ts"
Cohesion: 0.08
Nodes (23): COLORES, Componentes(), Formato, FORMATOS, Muestra(), Pestana, PESTANAS, Seccion() (+15 more)

### Community 1 - "separar/worker.ts"
Cohesion: 0.22
Nodes (18): BINS, cuadrosDe(), espectroCuadro(), F, Fft, HOP, mascara(), N_FFT (+10 more)

### Community 2 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, @impromptu/media@workspace:*, @impromptu/midi@workspace:*, @impromptu/render@workspace:*, lucide-react@catalog:, react@catalog:, react-router@catalog:, @supabase/supabase-js@2.120.1 (+6 more)

### Community 3 - "package.json"
Cohesion: 0.07
Nodes (38): description, devDependencies, eslint@catalog:, @eslint/js@catalog:, eslint-plugin-react-hooks@catalog:, globals@catalog:, @playwright/test@catalog:, prettier@catalog: (+30 more)

### Community 4 - "ui/package.json"
Cohesion: 0.10
Nodes (25): dependencies, @fontsource/archivo@catalog:, @fontsource/martian-mono@catalog:, description, devDependencies, react@catalog:, @types/react@catalog:, typescript@catalog: (+17 more)

### Community 5 - "catalog"
Cohesion: 0.06
Nodes (35): allowBuilds, core-js, electron, electron-winstaller, gl, protobufjs, catalog, eslint (+27 more)

### Community 6 - "with"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, jobs, verificar, name, on, pull_request (+15 more)

### Community 7 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, isolatedModules, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch, noImplicitOverride (+8 more)

### Community 8 - "Funciones por bloque"
Cohesion: 0.12
Nodes (15): Celular, El problema, En vivo, Estudio (crear videos) — primero, Fuera de alcance por ahora, Funciones por bloque, Lo que nos diferencia (no negociable), Modelo de sostenibilidad (+7 more)

### Community 9 - "practice/package.json"
Cohesion: 0.11
Nodes (21): dependencies, @impromptu/core@workspace:*, description, devDependencies, @impromptu/midi@workspace:*, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+13 more)

### Community 10 - "ARQUITECTURA — Impromptu"
Cohesion: 0.25
Nodes (8): ARQUITECTURA — Impromptu, Estructura del monorepo, Modelo de datos (packages/core), Plataformas, Presupuestos de rendimiento, Principios, Seguridad y privacidad, Stack

### Community 11 - "tasks"
Cohesion: 0.15
Nodes (12): dependsOn, outputs, cache, persistent, $schema, tasks, build, dev (+4 more)

### Community 12 - "ROADMAP — Impromptu"
Cohesion: 0.15
Nodes (13): Fase 0 — Cimientos, Fase 10 — Editor de partitura y video de la partitura (pedido de Jacobo, 2026-11-17), Fase 11 — Gráficos mejores (pedido de Jacobo, 2026-11-18), Fase 1 — Visualizador desde un MIDI, Fase 2 — Teclado en vivo, pedales y modo en vivo, Fase 3 — Cámara, plantillas y exportar (v0.1), Fase 4 — Manos y dedos, Fase 5 — Audio o micrófono a notas (+5 more)

### Community 13 - "audio/package.json"
Cohesion: 0.13
Nodes (17): dependencies, @impromptu/core@workspace:*, description, devDependencies, typescript@catalog:, vitest@catalog:, exports, @impromptu/core (+9 more)

### Community 14 - "core/src/index.ts"
Cohesion: 0.10
Nodes (18): saveMidi(), ADR-011 · Líneas de compás y pulso en el visualizador, Strikeable, beatAt(), beatGrid(), tempoAt(), Seconds, TempoPoint (+10 more)

### Community 15 - "media/package.json"
Cohesion: 0.13
Nodes (17): dependencies, @impromptu/core@workspace:*, description, devDependencies, typescript@catalog:, vitest@catalog:, exports, @impromptu/core (+9 more)

### Community 16 - "midi/package.json"
Cohesion: 0.11
Nodes (20): dependencies, @impromptu/core@workspace:*, midi-file@catalog:, description, devDependencies, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+12 more)

### Community 17 - "render/package.json"
Cohesion: 0.10
Nodes (23): dependencies, @impromptu/core@workspace:*, pixi.js@catalog:, three@0.187.0, description, devDependencies, @types/three@0.187.0, typescript@catalog: (+15 more)

### Community 18 - "transcribe/src/index.ts"
Cohesion: 0.13
Nodes (25): NotesOptions, RawNote, DEFAULT_PARAMS, dropWorker(), getWorker(), isTranscriberReady(), MODEL_RATE, PARAMS_CUERDAS (+17 more)

### Community 19 - "Visualizer"
Cohesion: 0.10
Nodes (7): CameraState, CameraVideo, KeyboardCalibration, Rasgueo, indexNotes(), VisualSettings, Visualizer

### Community 20 - "Celular.tsx"
Cohesion: 0.07
Nodes (35): lockOrientation(), Celular(), Girar(), Grabando(), Miniatura(), Mode, MODES, Pieza() (+27 more)

### Community 21 - "VERIFICACIONES — antes de decir "listo""
Cohesion: 0.22
Nodes (8): 1. Siempre, 2. Interfaz, 3. Modelo de datos y tiempo, 4. MIDI y teclado real, 5. Visualizador y exportación, 6. Transcripción (fase 5+), 7. Privacidad, VERIFICACIONES — antes de decir "listo"

### Community 22 - "pages.yml"
Cohesion: 0.06
Nodes (31): concurrency, cancel-in-progress, group, runs-on, steps, timeout-minutes, VITE_BASE, name (+23 more)

### Community 23 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 24 - "practice/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 25 - "ui/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 26 - "Cómo empezar (para Jacobo)"
Cohesion: 0.29
Nodes (6): 1. Crear el repositorio, 2. Instalar las herramientas (una vez), 3. Arrancar la fase 0, 4. Lo que puedes ir haciendo tú (sin código), 5. Después de cada fase, Cómo empezar (para Jacobo)

### Community 27 - "HERRAMIENTAS — Graphify, plugins y skills"
Cohesion: 0.25
Nodes (7): Comandos del proyecto (`.claude/commands/`), Graphify (ahorro de tokens), HERRAMIENTAS — Graphify, plugins y skills, Para más adelante, Plugins de diseño (se instalan en Claude Code, no en la terminal del sistema), Pruebas y verificación, Regla del equipo de Jacobo: todo en D:

### Community 28 - "INVESTIGACIÓN — hallazgos iniciales (noviembre de 2026)"
Cohesion: 0.29
Nodes (6): Competencia, Fuentes, INVESTIGACIÓN — hallazgos iniciales (noviembre de 2026), Referencias de estilo, Tecnología clave, Yamaha PSR-E343 (equipo de pruebas de Jacobo)

### Community 29 - "AGENTS.md — Impromptu"
Cohesion: 0.40
Nodes (4): AGENTS.md — Impromptu, Antes de tocar código, Reglas, Roles sugeridos para subagentes

### Community 30 - "Teclado.kt"
Cohesion: 0.11
Nodes (11): Pedal, TipoPedal, Sostenuto, Sustain, UnaCorda, Formato, Leido, Smf (+3 more)

### Community 31 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, framework, headers, installCommand, outputDirectory, rewrites, $schema

### Community 32 - "midi/src/index.ts"
Cohesion: 0.08
Nodes (21): startCameraRecording(), liveNow(), LiveSession, IdFactory, KeyboardRange, ImportOptions, applyCurve(), LiveEvent (+13 more)

### Community 33 - "audio/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 34 - "core/tsconfig.json"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 35 - "export/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 36 - "media/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 37 - "midi/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 38 - "render/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 39 - ".prettierrc.json"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

### Community 41 - "LogoIntro.tsx"
Cohesion: 0.13
Nodes (17): fallDur(), FALLING_NOTES, iconKeyX(), KEY_STYLES, keyUnderLetter(), LETTER_STYLES, LETTERS, LogoIntroProps (+9 more)

### Community 48 - "PiezaPantalla.kt"
Cohesion: 0.08
Nodes (11): GrabarPantalla(), HojaEnVivo(), object@L218, WebViewClient, BarraVideo(), compartirArchivo(), compartirTexto(), PartituraPantalla() (+3 more)

### Community 54 - "Estudio.tsx"
Cohesion: 0.10
Nodes (35): Ajustes(), ASPECTS, ESCUCHAR, Estudio(), NOMBRE_HOJA, ScoreTab, SPEEDS, tabsPara() (+27 more)

### Community 55 - "export/src/export.ts"
Cohesion: 0.21
Nodes (27): chooseFormat(), DecodedFrame, ExportError, ExportFailure, ExportOptions, ExportProgress, ExportResult, exportVideo() (+19 more)

### Community 56 - "align.ts"
Cohesion: 0.09
Nodes (30): sonidos(), BUG-001 · El audio propio y el video se sincronizaban con el desfase al revés, BUG-002 · Celular: al cancelar la conversión de una grabación, la app se queda "grabando" y se traba, BUG-003 · Celular: no hay un botón claro para volver, y el "atrás" de Android cierra la app, BUG-004 · Celular: la app se cierra al convertir una grabación, BUG-005 · Celular: el video exportado sale con el audio corrido (~2 s), BUG-006 · La tablatura del bajo salía con 6 líneas y las notas en cuerdas equivocadas, BUG-007 · En la web, la batería grabada nunca se escuchaba (sonaba la sintetizada) (+22 more)

### Community 57 - "SettingsPanel.tsx"
Cohesion: 0.08
Nodes (24): useAudio, AFINACIONES_UI, BACKGROUNDS, BRILLO_DE, CalidadDelPiano(), CALIDADES, CAMARAS_3D, ESTILOS_TECLADO (+16 more)

### Community 60 - "transcribe/package.json"
Cohesion: 0.08
Nodes (32): dependencies, @impromptu/core@workspace:*, onnxruntime-web@1.31.1, @spotify/basic-pitch@1.0.1, @tensorflow/tfjs@3.21.0, description, devDependencies, @impromptu/audio@workspace:* (+24 more)

### Community 62 - "import.ts"
Cohesion: 0.12
Nodes (17): sortPedals(), importMidi(), instrumentoDePista(), MAJOR_KEYS, meterAndKey(), MINOR_KEYS, readTrack(), sameNotes() (+9 more)

### Community 63 - "NoteEvent"
Cohesion: 0.07
Nodes (42): PiezaWeb, ADR-003 · Modelo de datos con mano, dedo, pedal e instrumento desde el inicio, note(), pedalDownRanges(), rangeAt(), resolveVoices(), Voice, KEYBOARD_61 (+34 more)

### Community 64 - "Nota"
Cohesion: 0.16
Nodes (8): Nota, Estado, Manos, Tecnicas, Golpe, Rasgueo, ManosYRasgueoTest, TecnicasTest

### Community 65 - "keyboard-layout.ts"
Cohesion: 0.12
Nodes (22): ADR-0006, calibratedKeyboard(), calibratedKeyLine(), coverRect(), VideoRect, BLACK, BLACK_LENGTH, BLACK_OFFSET (+14 more)

### Community 66 - "core/package.json"
Cohesion: 0.15
Nodes (14): description, devDependencies, typescript@catalog:, vitest@catalog:, exports, typescript, vitest, name (+6 more)

### Community 67 - "desktop/package.json"
Cohesion: 0.14
Nodes (15): description, devDependencies, electron@44.10.1, electron-builder@26.18.1, @types/node@catalog:, typescript@catalog:, @types/node, typescript (+7 more)

### Community 68 - "build"
Cohesion: 0.12
Nodes (17): build, appId, copyright, directories, extraResources, files, nsis, productName (+9 more)

### Community 69 - "notation/package.json"
Cohesion: 0.11
Nodes (21): dependencies, @impromptu/core@workspace:*, description, devDependencies, @impromptu/midi@workspace:*, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+13 more)

### Community 70 - "Paquetes.kt"
Cohesion: 0.11
Nodes (6): Salamander, Avance, Ia, Modelo, Paquetes, Sonido

### Community 71 - "mobile/package.json"
Cohesion: 0.10
Nodes (24): description, devDependencies, @impromptu/core@workspace:*, @impromptu/notation@workspace:*, opensheetmusicdisplay@2.2.1, @types/node@catalog:, typescript@catalog:, vite@catalog: (+16 more)

### Community 72 - "CLAUDE.md — Impromptu (léelo SIEMPRE al empezar)"
Cohesion: 0.25
Nodes (8): CLAUDE.md — Impromptu (léelo SIEMPRE al empezar), Diseño, Dónde está cada cosa, graphify, Protocolo de cada sesión, Qué construimos, Regla de producto número 1, Reglas de oro técnicas

### Community 73 - "DESIGN — Identidad de Impromptu"
Cohesion: 0.25
Nodes (8): 1. Logo, 2. Color (tokens), 3. Tipografía, 4. Componentes, 5. Pantallas de referencia, 6. Reglas para que no parezca hecho con IA, 7. Voz de la interfaz, DESIGN — Identidad de Impromptu

### Community 74 - "LICENCIAS — qué se puede usar"
Cohesion: 0.25
Nodes (7): Algoritmos y datos, Créditos visibles en la app, Librerías, Licencia del proyecto, LICENCIAS — qué se puede usar, Modelos de IA, Proyectos que NO se copian

### Community 75 - "impromptu"
Cohesion: 0.29
Nodes (7): Apoyar el proyecto, Créditos, Cómo empezar, impromptu, Lo que viene, Para desarrolladores, Qué puedes hacer hoy

### Community 76 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, preview, test, typecheck

### Community 77 - "EstiloNota.kt"
Cohesion: 0.24
Nodes (6): aclarar(), conAlfa(), frac(), oscurecer(), Paleta, PintorNotas

### Community 79 - "Flujos principales"
Cohesion: 0.40
Nodes (5): En vivo y OBS, Exportar video, Flujos principales, Grabar en vivo, Transcripción (fase 5)

### Community 80 - "visualizer.ts"
Cohesion: 0.10
Nodes (22): Beat, SIMBOLO_TECNICA, rasgueos(), nota(), pulsos, COLOR_BAQUETA, installLabelFont(), labelFor() (+14 more)

### Community 81 - "notation/src/index.ts"
Cohesion: 0.06
Nodes (52): 2026-11-18 (tarde) · Pedidos de Jacobo tras probar la app, BarraEdicion, Edicion, editar(), estilosEditor(), FIGURAS, hacerSeleccionable(), largoCompas() (+44 more)

### Community 82 - "main.cts"
Cohesion: 0.25
Nodes (8): createSplash(), createWindow(), ADR-0018, inside(), ISOLATION, menu(), send(), serve()

### Community 83 - "MainActivity.kt"
Cohesion: 0.06
Nodes (14): Ajustes, App(), Exportar, Grabar, importarMidi(), Inicio, MainActivity, Microfono (+6 more)

### Community 85 - "MicrofonoPantalla.kt"
Cohesion: 0.06
Nodes (9): Avance(), Confirmar(), Encabezado(), Panel(), PedirTexto(), Campo(), CuentaPanel(), C3 (+1 more)

### Community 86 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, types, verbatimModuleSyntax, extends, include, ../../tsconfig.base.json

### Community 87 - "Estado"
Cohesion: 0.24
Nodes (7): Bajando, Estado, Fallo, Instalacion, Lista, PreparandoIa, Quieta

### Community 88 - ".renderFrame"
Cohesion: 0.16
Nodes (8): aclarar(), PintorNotas, Pool, noteRect(), azar(), hashId(), lighten(), luminance()

### Community 89 - "Secuencia"
Cohesion: 0.14
Nodes (3): E, Motor, Secuencia

### Community 90 - "DECISIONES (ADRs)"
Cohesion: 0.11
Nodes (18): ADR-001 · Web primero, una sola base de código, ADR-002 · Todo se procesa en el equipo del usuario, ADR-004 · Exportación por render offline determinista, ADR-005 · PixiJS para el visualizador, ADR-006 · Identidad C3 · Consola ámbar, ADR-007 · Licencias no comerciales fuera del núcleo, ADR-008 · Tres productos: web, PC y celular instalable, sin conexión, ADR-010 · Estilo y brillo de las notas en `VisualProject.effects` (+10 more)

### Community 91 - "Transkun.kt"
Cohesion: 0.10
Nodes (7): Cancelada, Constantes, Decodificacion, Espectro, Evento, Modelos, Transkun

### Community 92 - "compilerOptions"
Cohesion: 0.29
Nodes (6): compilerOptions, noEmit, outDir, rootDir, extends, ./tsconfig.json

### Community 93 - "Piano"
Cohesion: 0.09
Nodes (23): AudioState, ADR-009 · Piano propio con Web Audio en lugar de `@tonejs/piano`, cadenaMaestra(), VOLUMEN_EXTRA, ActiveVoice, LoadProgress, MAX_VOICES, PANEL_SUSTAIN_MAX (+15 more)

### Community 94 - "transcribe/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 95 - "createNoteEvent"
Cohesion: 0.09
Nodes (41): aTake(), CHORDS, createDemoBateria(), createDemoGuitarra(), createDemoPiece(), MELODY, Vista, VISTAS (+33 more)

### Community 97 - "Renderizador"
Cohesion: 0.25
Nodes (3): esNegra(), Opciones, Renderizador

### Community 98 - "notation/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 99 - "dev.mjs"
Cohesion: 0.18
Nodes (7): electron, require, desktopEnv, inherited, installer, r, require

### Community 100 - "EstiloNota"
Cohesion: 0.09
Nodes (17): Grupo, Convertidas, Grabadas, Midi, Todo, Videos, EstiloNota, Bloque (+9 more)

### Community 101 - "estilos-nota.ts"
Cohesion: 0.14
Nodes (15): Ctx, DELGADEZ, dibujar(), esEstiloNuevo(), EstiloNuevo, ESTILOS_NUEVOS, fract(), FRANJAS_ORO (+7 more)

### Community 102 - "InicioPantalla.kt"
Cohesion: 0.09
Nodes (12): VideoGuardado, Videos, BotonIcono(), Accion(), AvisoActualizacion(), EstadoTeclado(), FilaPieza(), FilaVideo() (+4 more)

### Community 103 - "web/vite.config.ts"
Cohesion: 0.14
Nodes (6): brandDir, CARPETAS_SONIDO, isolation, sonidosDir, TIPOS, brand

### Community 104 - "musicxml.ts"
Cohesion: 0.10
Nodes (31): 2026-12-20 · La guitarra 3D por fin funciona: notas cayendo, cuerdas que vibran y la Negra sin deslumbrar, HIHAT_ABIERTO, PiezaBateria, piezaDeNota(), PIEZAS_BATERIA, POR_NOTA, Afinacion, AFINACIONES (+23 more)

### Community 105 - "AudioEngine"
Cohesion: 0.14
Nodes (4): AudioEngine, lowerBound(), avisarDescarga(), terminarDescarga()

### Community 106 - "LivePlayer"
Cohesion: 0.25
Nodes (3): 2026-11-16 · Fase 2 · Teclado en vivo, pedales y modo en vivo, LivePlayer, LiveVoiceHandle

### Community 107 - "transkun/worker.ts"
Cohesion: 0.18
Nodes (21): continuousBernoulliMean(), finishEvents(), Interval, mergeSegment(), segmentNotes(), TkNote, viterbiBackward(), fft() (+13 more)

### Community 109 - "Button"
Cohesion: 0.18
Nodes (17): cargarNube(), CuentaPanel(), Cuenta, useCuenta, onMenuAction(), Inicio(), ConvertAudioButton(), EstadoMic() (+9 more)

### Community 111 - "export/package.json"
Cohesion: 0.11
Nodes (22): dependencies, @impromptu/audio@workspace:*, @impromptu/core@workspace:*, @impromptu/render@workspace:*, mediabunny@catalog:, description, devDependencies, typescript@catalog: (+14 more)

### Community 112 - "actualizar.cts"
Cohesion: 0.33
Nodes (7): actualizarAlAbrir(), Asset, bajar(), buscarActualizacion(), esMasNueva(), Release, ultimoRelease()

### Community 113 - "fingering.ts"
Cohesion: 0.21
Nodes (14): ADR-0012, Finger, chordOptions(), FINGERS, isBlack(), linkCost(), ownCost(), placementCost() (+6 more)

### Community 114 - "Pieza"
Cohesion: 0.11
Nodes (10): Origen, Audio, Microfono, Midi, Teclado, Pieza, Borrada, Cambio (+2 more)

### Community 115 - "Plantilla"
Cohesion: 0.13
Nodes (14): 2026-11-16 · Fase 1 · Visualizador desde un MIDI, 2026-11-16 · Planeación, 2026-11-17 · Fase 4 · Manos y dedos, 2026-11-17 · Fase 5 · Audio a notas, 2026-11-17 · Fase 5 (continuación) · Piano con pedal, micrófono en vivo y Mamut Herd, 2026-11-17 · Fase 6 · Partitura, 2026-11-17 · Fase 8 · Apps de PC y Android, 2026-11-18 · Fase 8 · App de Android nativa (Kotlin + Compose) (+6 more)

### Community 116 - "Landing.tsx"
Cohesion: 0.07
Nodes (37): MAMUT_HERD, MamutHerdSello(), PROPORCION, abrirPantalla(), connectDesktopMenu(), DesktopBridge, isDesktop(), MenuAction (+29 more)

### Community 117 - "colores.ts"
Cohesion: 0.13
Nodes (21): ColorField(), PARTES, Props, Lo que dijo Jacobo al probar la app nativa (2026-11-18), aHex(), AjustesColor, ARCOIRIS_12, colorSegunModo() (+13 more)

### Community 118 - "MuestrasTest.kt"
Cohesion: 0.26
Nodes (6): Capa, Manifiesto, Muestras, Zona, MuestrasTest, 2026-11-19 · Pedido 25: sonidos grabados de guitarra, bajo y batería

### Community 119 - "instrumentos.ts"
Cohesion: 0.19
Nodes (14): Baqueta, baquetas(), PIES, PLATILLOS, golpe(), Carriles, carriles(), carrilesBateria() (+6 more)

### Community 120 - "video.ts"
Cohesion: 0.06
Nodes (55): AudioStatus, NOMBRE_BANCO, PIANO_ESTUDIO_URL, AudioSection(), fmt(), openOwnAudio(), QUALITY_TEXT, CalibrateDialog() (+47 more)

### Community 121 - "ColaPanel.kt"
Cohesion: 0.15
Nodes (4): ColaConversiones(), FilaEsperando(), FilaTrabajando(), relojDeCuadros()

### Community 123 - "PiezaPantalla.kt"
Cohesion: 0.26
Nodes (7): formatoTiempo(), BarraTiempo(), ColorConNumeros(), Lienzo(), PanelDiseno(), PiezaPantalla(), Chip()

### Community 124 - "nube.ts"
Cohesion: 0.09
Nodes (50): conMediosLocales(), entrarConCodigo(), fechaDe(), fila(), guardarSincronizadas(), iniciarCuenta(), leerSincronizadas(), marcarBorrada() (+42 more)

### Community 125 - "ScoreTab.tsx"
Cohesion: 0.09
Nodes (30): download(), Meter, METERS, ScoreTab(), SOURCE_TEXT, VISTAS_TAB, Burbuja(), ASPECTS (+22 more)

### Community 126 - "Conversiones"
Cohesion: 0.12
Nodes (4): AvanceSuave, Conversiones, Terminada, TrabajoConversion

### Community 127 - "demos-midi.mjs"
Cohesion: 0.17
Nodes (12): acordes, bajo, funk, guitarra, guitarraMelodia, melodia, midi(), piezas (+4 more)

### Community 128 - "edit.ts"
Cohesion: 0.26
Nodes (13): autoAssign(), hasNoHands(), mapNotes(), NoteMap, refinger(), removeNotes(), resizeNotes(), setFinger() (+5 more)

### Community 130 - "audio/src/index.ts"
Cohesion: 0.17
Nodes (19): archivosDe(), Banco, bancoDe(), CapaBateria, golpeBateria(), Manifiesto, zonas, ZonaCuerda (+11 more)

### Community 131 - "main.ts"
Cohesion: 0.09
Nodes (24): aplicar(), baseMs, compasActual, cuadro(), dibujar(), elegir(), enVivo(), futuro (+16 more)

### Community 132 - "CopiarModelos"
Cohesion: 0.10
Nodes (7): CopiarModelos, compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 133 - "piano.mjs"
Cohesion: 0.18
Nodes (8): CAPAS, cola, convertir(), ejecutar, NOMBRES, paralelos, TECLAS, trabajos

### Community 134 - "Teclado.kt"
Cohesion: 0.14
Nodes (5): Control, EventoMidi, Off, On, Teclado

### Community 135 - "Nube"
Cohesion: 0.23
Nodes (5): Estado, Codigo, Dentro, Fuera, Nube

### Community 136 - "transcribeStore.ts"
Cohesion: 0.09
Nodes (23): avances, Conversion, mb(), Model, nextAudioName(), NOMBRE_INSTRUMENTO, pendientes, PIANO_MODEL_URL (+15 more)

### Community 139 - "web/vite.config.ts"
Cohesion: 0.12
Nodes (17): devDependencies, @types/node@catalog:, @types/react@catalog:, @types/react-dom@catalog:, typescript@catalog:, vite@catalog:, vite-plugin-pwa@catalog:, @vitejs/plugin-react@catalog: (+9 more)

### Community 140 - "Nube.kt"
Cohesion: 0.17
Nodes (7): Local, Plan, planear(), Remota, resumir(), TakeJson, NubeTest

### Community 152 - "ActualizadorTest.kt"
Cohesion: 0.16
Nodes (5): Actualizador, esMasNueva(), Version, ActualizadorTest, 2026-12-20 · Release v0.2.0 en GitHub, actualizador, piano solo cuando se usa y cámara de guitarra tipo Whammy

### Community 155 - "web/package.json"
Cohesion: 0.20
Nodes (9): @impromptu/audio@workspace:*, opensheetmusicdisplay@2.2.1, description, @impromptu/audio, opensheetmusicdisplay, name, private, type (+1 more)

### Community 156 - "Error: Impromptu se cierra en la cola de conversiones (índice -1)"
Cohesion: 0.40
Nodes (4): Arreglo sugerido, Causa (probable), El error, Error: Impromptu se cierra en la cola de conversiones (índice -1)

### Community 157 - "AvanceSuave"
Cohesion: 0.29
Nodes (4): AvanceSuave, fraseDeEspera(), FRASES, textoRestante()

### Community 159 - "Sampler"
Cohesion: 0.16
Nodes (4): Limitador, Sampler, Voz, Paquete

### Community 160 - "ExportarPantalla.kt"
Cohesion: 0.10
Nodes (10): AjustesPantalla(), Cabeza(), PaquetesPantalla(), notasCayendo(), PresentacionPantalla(), Punto(), Etiqueta(), Interruptor() (+2 more)

### Community 161 - "DetectorBateria"
Cohesion: 0.42
Nodes (3): Bandas, DetectorBateria, Golpe

### Community 163 - "guitarra3d/index.ts"
Cohesion: 0.43
Nodes (5): CamaraGuitarra, OpcionesGuitarra3D, MODELO_MANO, ModeloGuitarra, MODELOS_GUITARRA

### Community 164 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, compile, dev, dist, electron:get, typecheck

### Community 165 - "geometria.ts"
Cohesion: 0.22
Nodes (16): AjusteCamara, NotaCuerda, NotaVisible, ANCHO_CEJUELA, ANCHO_FINAL, anchoEn(), Anchos, ANCHOS_REALES (+8 more)

### Community 166 - "Sintes"
Cohesion: 0.15
Nodes (12): Sintes, Timbre, Acero, Bajo, Electrica, Nylon, Voz, Instrumento (+4 more)

### Community 168 - "Icono"
Cohesion: 0.15
Nodes (7): BotonGrabar(), Consejos(), EstadoGrabacion(), GrabadoraMic, MicrofonoPantalla(), Onda(), rememberPedirNotificaciones()

### Community 169 - "alinear.ts"
Cohesion: 0.31
Nodes (6): Alineacion, alinear(), cruz(), ejesPrincipales(), por(), Vec3

### Community 170 - "ref_node_fs"
Cohesion: 0.19
Nodes (6): androidEnv, r, r, { version }, outDir, [width = 1920, height = 1080, fps = 60]

### Community 171 - "bateria.ts"
Cohesion: 0.39
Nodes (7): Bandas, bandas(), caida(), detectarBateria(), fft(), Golpe, golpesEnBanda()

### Community 172 - "Etapa"
Cohesion: 0.15
Nodes (11): Etapa, Armando, Descargando, Escuchando, Esperando, Leyendo, Preparando, Separando (+3 more)

### Community 174 - "muestras.mjs"
Cohesion: 0.26
Nodes (11): BATERIA, bateria(), CAPAS_BATERIA, convertir(), cuerdas(), DESTINO, leerSfz(), nombreNota() (+3 more)

### Community 175 - ".asignar"
Cohesion: 0.21
Nodes (6): Bateria, Forma, Guitarra, Pieza, Posicion, InstrumentosTest

### Community 176 - "practice.test.ts"
Cohesion: 0.27
Nodes (8): Hand, alcance(), avg(), Estado, separateHands(), fixtures, melody(), note()

### Community 177 - "scene.test.ts"
Cohesion: 0.12
Nodes (20): 2026-11-17 · Fase 7 · Tutoriales y práctica, BASE_LOOKAHEAD, Direction, forEachNoteIn(), FrameLayout, frameLayout(), isSounding(), lowerBound() (+12 more)

### Community 179 - "Impromptu"
Cohesion: 0.06
Nodes (3): Banco, Impromptu, ServicioTrabajos

### Community 188 - "Lo que queda (resumen al 2026-11-17)"
Cohesion: 0.22
Nodes (8): App de Android NATIVA (decidido por Jacobo, 2026-11-17; construida el 2026-11-18, ADR-019, sin verificar en un celular), Decisiones de Jacobo abiertas, Lo que queda (resumen al 2026-11-17), Para que pruebe Jacobo, Para subir a Hugging Face (P15 y P21), Pedidos de Jacobo después de probar las apps (2026-11-17), PENDIENTES — decisiones e insumos de Jacobo, Por construir

### Community 195 - "Exportador.kt"
Cohesion: 0.12
Nodes (3): BancoGrabado, Exportador, SuperficieGl

### Community 196 - "ExportarPantalla.kt"
Cohesion: 0.13
Nodes (14): AvanceExportacion(), Estado, Exportacion, ExportarPantalla(), Fallo, Formato, Cuadrado, Horizontal (+6 more)

### Community 197 - "Decodificar.kt"
Cohesion: 0.16
Nodes (3): Decodificar, Floats, Pcm

### Community 198 - "WaitMode"
Cohesion: 0.15
Nodes (9): PracticeState, rebuild(), ADR-017 · Tutorial: modo espera, mano que se practica y pedal grande, FingeringOptions, HandOptions, PracticeChord, practiceChords(), WaitMode (+1 more)

### Community 201 - "plan.ts"
Cohesion: 0.38
Nodes (5): comparar(), Local, Plan, planear(), Remota

## Knowledge Gaps
- **83 isolated node(s):** `ADR-0018`, `./tsconfig.json`, `../../tsconfig.base.json`, `Presentacion`, `Partitura` (+78 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1139 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **60 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Lo que dijo Jacobo al probar la app nativa (2026-11-18)` connect `colores.ts` to `Nota`, `PiezasViejasTest.kt`, `main.ts`, `EstiloNota`, `Nube.kt`, `Transkun.kt`, `Lo que queda (resumen al 2026-11-17)`, `NoteEvent`?**
  _High betweenness centrality (0.297) - this node is a cross-community bridge._
- **What connects `ADR-0018`, `./tsconfig.json`, `../../tsconfig.base.json` to the rest of the system?**
  _83 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ui/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08350951374207188 - nodes in this community are weakly interconnected._
- **Why does `NubeTest` connect `Nube.kt` to `Nota`, `Pieza`, `Plantilla`, `colores.ts`, `Teclado.kt`?**
  _High betweenness centrality (0.248) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `Pieza` connect `Pieza` to `Nota`, `PiezasViejasTest.kt`, `Exportador.kt`, `EstiloNota`, `ExportarPantalla.kt`, `InicioPantalla.kt`, `Nube`, `Nube.kt`, `PiezaPantalla.kt`, `Secuencia`, `Teclado.kt`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06538461538461539 - nodes in this community are weakly interconnected._