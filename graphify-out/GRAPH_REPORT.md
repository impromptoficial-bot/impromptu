# Graph Report - impromptu  (2026-12-20)

## Corpus Check
- 367 files · ~238,870 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 249 file(s) not represented in the graph (top: .flac 175, .css 38, .xml 8)

## Summary
- 3515 nodes · 8457 edges · 203 communities (143 shown, 60 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 178 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a1279ccb`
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
- ScoreTab.tsx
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
- import.ts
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
- ExportarPantalla.kt
- Estudio.tsx
- export/src/export.ts
- Transport
- SettingsPanel.tsx
- transcribe/package.json
- transcribe/README.md
- model.ts
- studio/live.ts
- studio/live.ts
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
- ColaPanel.kt
- NoteEvent
- main.cts
- MainActivity.kt
- Nota
- Videos.kt
- compilerOptions
- Estado
- practice.ts
- Secuencia
- DECISIONES (ADRs)
- Transkun.kt
- compilerOptions
- piano.ts
- transcribe/tsconfig.json
- createNoteEvent
- Renderizador
- notation/tsconfig.json
- dev.mjs
- Comun.kt
- estilos-nota.ts
- InicioPantalla.kt
- web/vite.config.ts
- BasicPitch
- AudioEngine
- LivePlayer
- store.ts
- Etapa
- Instrument
- .aMono
- export/package.json
- actualizar.cts
- LiveSession
- .normalizar
- assertequals
- Landing.tsx
- colores.ts
- transkun/worker.ts
- Instrumento
- Recorder
- PedalEvent
- CuentaPanel.kt
- PiezaPantalla.kt
- nube.ts
- fingering.ts
- Conversiones
- demos-midi.mjs
- main.ts
- PiezasViejasTest.kt
- audio/src/index.ts
- hornear.py
- CopiarModelos
- piano.mjs
- GrabarPantalla.kt
- bateria.ts
- transcribeStore.ts
- @playwright/test
- web/vite.config.ts
- Nube
- Transkun.kt
- WebMidiInput
- .dePieza
- Etapa
- web/package.json
- Error: Impromptu se cierra en la cola de conversiones (índice -1)
- AvanceSuave
- Nube.kt
- Sampler
- src/worker.ts
- DetectorBateria
- escena.ts
- plan.ts
- Piano
- click
- Nube.kt
- Icono
- scripts
- ref_node_fs
- notation/src/index.ts
- Estado
- muestras.mjs
- .asignar
- render/src/index.ts
- asignarTrastes
- ServicioTrabajos.kt
- Pieza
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
- Plantilla
- edit.ts
- guitarras3d/LEEME.md
- HojaVideo.kt
- LiveListener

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
- `ADR-009 · Piano propio con Web Audio en lugar de `@tonejs/piano`` --references--> `Piano`  [INFERRED]
  docs/DECISIONES.md → packages/audio/src/piano.ts
- `2026-12-20 · La guitarra 3D por fin funciona: notas cayendo, cuerdas que vibran y la Negra sin deslumbrar` --references--> `asignarTrastes()`  [INFERRED]
  docs/BITACORA.md → packages/core/src/guitar.ts
- `ADR-011 · Líneas de compás y pulso en el visualizador` --references--> `beatGrid()`  [INFERRED]
  docs/DECISIONES.md → packages/core/src/meter.ts

## Import Cycles
- None detected.

## Communities (203 total, 60 thin omitted)

### Community 0 - "ui/src/index.ts"
Cohesion: 0.08
Nodes (23): COLORES, Componentes(), Formato, FORMATOS, Muestra(), Pestana, PESTANAS, Seccion() (+15 more)

### Community 1 - "separar/worker.ts"
Cohesion: 0.17
Nodes (22): PARTE_DE, SepararEtapa, BINS, cuadrosDe(), espectroCuadro(), F, Fft, HOP (+14 more)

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

### Community 14 - "ScoreTab.tsx"
Cohesion: 0.08
Nodes (38): download(), Meter, METERS, ScoreTab(), SOURCE_TEXT, VISTAS_TAB, AudioStatus, engine (+30 more)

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
Cohesion: 0.15
Nodes (22): RawNote, DEFAULT_PARAMS, dropWorker(), getWorker(), isTranscriberReady(), MODEL_RATE, PARAMS_CUERDAS, peakLevel() (+14 more)

### Community 19 - "Visualizer"
Cohesion: 0.07
Nodes (14): CameraState, CameraVideo, KeyboardCalibration, Rasgueo, isSounding(), hexToNumber(), azar(), hashId() (+6 more)

### Community 20 - "Celular.tsx"
Cohesion: 0.10
Nodes (43): lockOrientation(), Ajustes(), Celular(), Girar(), Grabando(), Inicio(), Miniatura(), Mode (+35 more)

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
Cohesion: 0.07
Nodes (15): Pedal, TipoPedal, Sostenuto, Sustain, UnaCorda, Formato, Leido, Smf (+7 more)

### Community 31 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, framework, headers, installCommand, outputDirectory, rewrites, $schema

### Community 32 - "import.ts"
Cohesion: 0.08
Nodes (26): DEMO_PIECES, demoPieces, describeWarning(), LOCAL_PIECES, localPieces, OpenedTake, prettyName(), sortPedals() (+18 more)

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

### Community 48 - "ExportarPantalla.kt"
Cohesion: 0.08
Nodes (8): Formato, Cuadrado, Horizontal, Vertical, VistaPrevia(), notasCayendo(), PresentacionPantalla(), Punto()

### Community 54 - "Estudio.tsx"
Cohesion: 0.11
Nodes (30): ASPECTS, ESCUCHAR, Estudio(), NOMBRE_HOJA, ScoreTab, SPEEDS, tabsPara(), EditBar() (+22 more)

### Community 55 - "export/src/export.ts"
Cohesion: 0.21
Nodes (27): Take, chooseFormat(), DecodedFrame, ExportError, ExportFailure, ExportOptions, ExportProgress, ExportResult (+19 more)

### Community 57 - "SettingsPanel.tsx"
Cohesion: 0.08
Nodes (25): AFINACIONES_UI, BACKGROUNDS, BRILLO_DE, CalidadDelPiano(), CALIDADES, CAMARAS_3D, ESTILOS_TECLADO, HAND_SIZES (+17 more)

### Community 60 - "transcribe/package.json"
Cohesion: 0.09
Nodes (27): dependencies, @impromptu/core@workspace:*, onnxruntime-web@1.31.1, @spotify/basic-pitch@1.0.1, @tensorflow/tfjs@3.21.0, description, devDependencies, @impromptu/audio@workspace:* (+19 more)

### Community 62 - "model.ts"
Cohesion: 0.08
Nodes (36): ADR-003 · Modelo de datos con mano, dedo, pedal e instrumento desde el inicio, KEYBOARD_61, NoteInput, ADR-0003, WithCrypto, Beat, MediaRef, NoteEvent (+28 more)

### Community 63 - "studio/live.ts"
Cohesion: 0.14
Nodes (21): startCameraRecording(), stopCameraRecording(), LiveState, MidiStatus, readRecordMic(), deleteMedia(), folder(), loadMedia() (+13 more)

### Community 64 - "studio/live.ts"
Cohesion: 0.24
Nodes (13): KeyboardRange, applyCurve(), LiveEvent, normalizeMessage(), DeviceProfile, GENERIC_PROFILE, profileFor(), PROFILES (+5 more)

### Community 65 - "keyboard-layout.ts"
Cohesion: 0.24
Nodes (10): calibratedKeyboard(), calibratedKeyLine(), coverRect(), VideoRect, BLACK, BLACK_OFFSET, BLACK_WIDTH, isBlack() (+2 more)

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
Nodes (5): Avance, Ia, Modelo, Paquetes, Sonido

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
Cohesion: 0.19
Nodes (6): aclarar(), conAlfa(), frac(), oscurecer(), Paleta, PintorNotas

### Community 79 - "Flujos principales"
Cohesion: 0.40
Nodes (5): En vivo y OBS, Exportar video, Flujos principales, Grabar en vivo, Transcripción (fase 5)

### Community 80 - "ColaPanel.kt"
Cohesion: 0.16
Nodes (3): ColaConversiones(), FilaEsperando(), relojDeCuadros()

### Community 81 - "NoteEvent"
Cohesion: 0.08
Nodes (36): pedalValueAt(), BLACK_LENGTH, KeyboardLayout, BASE_LOOKAHEAD, Direction, forEachNoteIn(), FrameLayout, frameLayout() (+28 more)

### Community 82 - "main.cts"
Cohesion: 0.25
Nodes (8): createSplash(), createWindow(), ADR-0018, inside(), ISOLATION, menu(), send(), serve()

### Community 83 - "MainActivity.kt"
Cohesion: 0.06
Nodes (16): Ajustes, App(), Exportar, Grabar, importarMidi(), Inicio, MainActivity, Microfono (+8 more)

### Community 84 - "Nota"
Cohesion: 0.17
Nodes (8): Nota, Estado, Manos, Tecnicas, Golpe, Rasgueo, ManosYRasgueoTest, TecnicasTest

### Community 85 - "Videos.kt"
Cohesion: 0.17
Nodes (8): Grupo, Convertidas, Grabadas, Midi, Todo, Videos, VideoGuardado, Videos

### Community 86 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, types, verbatimModuleSyntax, extends, include, ../../tsconfig.base.json

### Community 87 - "Estado"
Cohesion: 0.20
Nodes (7): Bajando, Estado, Fallo, Instalacion, Lista, PreparandoIa, Quieta

### Community 88 - "practice.ts"
Cohesion: 0.19
Nodes (9): live, practice, PracticeHand, usePractice, HANDS, NAMES, noteName(), TutorialPanel() (+1 more)

### Community 89 - "Secuencia"
Cohesion: 0.13
Nodes (3): E, Motor, Secuencia

### Community 90 - "DECISIONES (ADRs)"
Cohesion: 0.10
Nodes (20): ADR-001 · Web primero, una sola base de código, ADR-002 · Todo se procesa en el equipo del usuario, ADR-004 · Exportación por render offline determinista, ADR-005 · PixiJS para el visualizador, ADR-006 · Identidad C3 · Consola ámbar, ADR-007 · Licencias no comerciales fuera del núcleo, ADR-008 · Tres productos: web, PC y celular instalable, sin conexión, ADR-009 · Piano propio con Web Audio en lugar de `@tonejs/piano` (+12 more)

### Community 91 - "Transkun.kt"
Cohesion: 0.10
Nodes (7): Cancelada, Constantes, Decodificacion, Espectro, Evento, Modelos, Transkun

### Community 92 - "compilerOptions"
Cohesion: 0.29
Nodes (6): compilerOptions, noEmit, outDir, rootDir, extends, ./tsconfig.json

### Community 93 - "piano.ts"
Cohesion: 0.13
Nodes (22): AudioState, note(), ActiveVoice, LoadProgress, MAX_VOICES, PANEL_SUSTAIN_MAX, PianoOptions, allSampleNames() (+14 more)

### Community 94 - "transcribe/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 95 - "createNoteEvent"
Cohesion: 0.12
Nodes (30): aTake(), CHORDS, createDemoBateria(), createDemoGuitarra(), createDemoPiece(), MELODY, piece(), tomaDeGolpes() (+22 more)

### Community 97 - "Renderizador"
Cohesion: 0.23
Nodes (3): esNegra(), Opciones, Renderizador

### Community 98 - "notation/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 99 - "dev.mjs"
Cohesion: 0.18
Nodes (7): electron, require, desktopEnv, inherited, installer, r, require

### Community 100 - "Comun.kt"
Cohesion: 0.10
Nodes (19): AjustesPantalla(), FilaTrabajando(), Avance(), Confirmar(), Encabezado(), Panel(), PedirTexto(), CuentaPanel() (+11 more)

### Community 101 - "estilos-nota.ts"
Cohesion: 0.12
Nodes (18): aclarar(), Ctx, DELGADEZ, dibujar(), esEstiloNuevo(), EstiloNuevo, ESTILOS_NUEVOS, fract() (+10 more)

### Community 102 - "InicioPantalla.kt"
Cohesion: 0.08
Nodes (11): BotonIcono(), Accion(), AvisoActualizacion(), EstadoTeclado(), FilaPieza(), FilaVideo(), InicioPantalla(), MiniAccion() (+3 more)

### Community 103 - "web/vite.config.ts"
Cohesion: 0.14
Nodes (6): brandDir, CARPETAS_SONIDO, isolation, sonidosDir, TIPOS, brand

### Community 105 - "AudioEngine"
Cohesion: 0.13
Nodes (6): AudioEngine, lowerBound(), avisarDescarga(), terminarDescarga(), takeVoices(), Voice

### Community 106 - "LivePlayer"
Cohesion: 0.25
Nodes (3): 2026-11-16 · Fase 2 · Teclado en vivo, pedales y modo en vivo, LivePlayer, LiveVoiceHandle

### Community 107 - "store.ts"
Cohesion: 0.07
Nodes (52): AudioSection(), fmt(), openOwnAudio(), QUALITY_TEXT, CalibrateDialog(), NAMES, noteName(), PitchField() (+44 more)

### Community 108 - "Etapa"
Cohesion: 0.09
Nodes (30): sonidos(), BUG-001 · El audio propio y el video se sincronizaban con el desfase al revés, BUG-002 · Celular: al cancelar la conversión de una grabación, la app se queda "grabando" y se traba, BUG-003 · Celular: no hay un botón claro para volver, y el "atrás" de Android cierra la app, BUG-004 · Celular: la app se cierra al convertir una grabación, BUG-005 · Celular: el video exportado sale con el audio corrido (~2 s), BUG-006 · La tablatura del bajo salía con 6 líneas y las notas en cuerdas equivocadas, BUG-007 · En la web, la batería grabada nunca se escuchaba (sonaba la sintetizada) (+22 more)

### Community 109 - "Instrument"
Cohesion: 0.20
Nodes (14): piezaDeNota(), Baqueta, baquetas(), PIES, PLATILLOS, Carriles, carriles(), carrilesBateria() (+6 more)

### Community 110 - ".aMono"
Cohesion: 0.19
Nodes (3): Decodificar, Floats, Pcm

### Community 111 - "export/package.json"
Cohesion: 0.11
Nodes (22): dependencies, @impromptu/audio@workspace:*, @impromptu/core@workspace:*, @impromptu/render@workspace:*, mediabunny@catalog:, description, devDependencies, typescript@catalog: (+14 more)

### Community 112 - "actualizar.cts"
Cohesion: 0.33
Nodes (7): actualizarAlAbrir(), Asset, bajar(), buscarActualizacion(), esMasNueva(), Release, ultimoRelease()

### Community 113 - "LiveSession"
Cohesion: 0.20
Nodes (3): conInstrumento(), liveNow(), LiveSession

### Community 115 - "assertequals"
Cohesion: 0.17
Nodes (5): Actualizador, esMasNueva(), Version, ActualizadorTest, 2026-12-20 · Release v0.2.0 en GitHub, actualizador, piano solo cuando se usa y cámara de guitarra tipo Whammy

### Community 116 - "Landing.tsx"
Cohesion: 0.05
Nodes (50): MAMUT_HERD, MamutHerdSello(), PROPORCION, cargarNube(), CuentaPanel(), Cuenta, useCuenta, abrirPantalla() (+42 more)

### Community 117 - "colores.ts"
Cohesion: 0.13
Nodes (20): ColorField(), PARTES, Props, aHex(), AjustesColor, ARCOIRIS_12, colorSegunModo(), deGrupo() (+12 more)

### Community 118 - "transkun/worker.ts"
Cohesion: 0.15
Nodes (24): continuousBernoulliMean(), finishEvents(), Interval, mergeSegment(), segmentNotes(), TkNote, viterbiBackward(), fft() (+16 more)

### Community 119 - "Instrumento"
Cohesion: 0.09
Nodes (19): BancoGrabado, Capa, Manifiesto, Muestras, Zona, Sintes, Timbre, Acero (+11 more)

### Community 120 - "Recorder"
Cohesion: 0.24
Nodes (4): IdFactory, ImportOptions, Recorder, toMicro()

### Community 121 - "PedalEvent"
Cohesion: 0.17
Nodes (12): Strikeable, PedalEvent, PedalKind, isPedalDown(), PEDAL_CC, pedalKindFromCC(), conTramos(), editarPedal() (+4 more)

### Community 122 - "CuentaPanel.kt"
Cohesion: 0.08
Nodes (3): Campo(), C3, Tipos

### Community 123 - "PiezaPantalla.kt"
Cohesion: 0.11
Nodes (7): formatoTiempo(), Impromptu, BarraTiempo(), ColorConNumeros(), Lienzo(), PanelDiseno(), PiezaPantalla()

### Community 124 - "nube.ts"
Cohesion: 0.24
Nodes (18): conMediosLocales(), entrarConCodigo(), fechaDe(), fila(), guardarSincronizadas(), iniciarCuenta(), leerSincronizadas(), marcarBorrada() (+10 more)

### Community 125 - "fingering.ts"
Cohesion: 0.07
Nodes (34): PracticeState, rebuild(), ADR-0012, 2026-11-17 · Fase 7 · Tutoriales y práctica, ADR-017 · Tutorial: modo espera, mano que se practica y pedal grande, Finger, Hand, chordOptions() (+26 more)

### Community 126 - "Conversiones"
Cohesion: 0.12
Nodes (4): AvanceSuave, Conversiones, Terminada, TrabajoConversion

### Community 127 - "demos-midi.mjs"
Cohesion: 0.17
Nodes (12): acordes, bajo, funk, guitarra, guitarraMelodia, melodia, midi(), piezas (+4 more)

### Community 128 - "main.ts"
Cohesion: 0.07
Nodes (26): aplicar(), baseMs, compasActual, cuadro(), dibujar(), elegir(), enVivo(), futuro (+18 more)

### Community 130 - "audio/src/index.ts"
Cohesion: 0.12
Nodes (21): archivosDe(), Banco, bancoDe(), CapaBateria, golpeBateria(), Manifiesto, zonas, ZonaCuerda (+13 more)

### Community 132 - "CopiarModelos"
Cohesion: 0.10
Nodes (7): CopiarModelos, compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 133 - "piano.mjs"
Cohesion: 0.18
Nodes (8): CAPAS, cola, convertir(), ejecutar, NOMBRES, paralelos, TECLAS, trabajos

### Community 134 - "GrabarPantalla.kt"
Cohesion: 0.07
Nodes (9): HojaEnVivo(), object@L218, WebViewClient, BarraVideo(), compartirArchivo(), compartirTexto(), PartituraPantalla(), WebViewClient (+1 more)

### Community 135 - "bateria.ts"
Cohesion: 0.39
Nodes (7): Bandas, bandas(), caida(), detectarBateria(), fft(), Golpe, golpesEnBanda()

### Community 136 - "transcribeStore.ts"
Cohesion: 0.11
Nodes (19): avances, Conversion, mb(), Model, nextAudioName(), NOMBRE_INSTRUMENTO, pendientes, PIANO_MODEL_URL (+11 more)

### Community 139 - "web/vite.config.ts"
Cohesion: 0.12
Nodes (17): devDependencies, @types/node@catalog:, @types/react@catalog:, @types/react-dom@catalog:, typescript@catalog:, vite@catalog:, vite-plugin-pwa@catalog:, @vitejs/plugin-react@catalog: (+9 more)

### Community 152 - "Etapa"
Cohesion: 0.15
Nodes (11): Etapa, Armando, Descargando, Escuchando, Esperando, Leyendo, Preparando, Separando (+3 more)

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
Cohesion: 0.15
Nodes (4): Banco, Salamander, Sampler, Voz

### Community 160 - "src/worker.ts"
Cohesion: 0.43
Nodes (5): post(), prepare(), run(), WorkerMessage, WorkerRequest

### Community 161 - "DetectorBateria"
Cohesion: 0.42
Nodes (3): Bandas, DetectorBateria, Golpe

### Community 163 - "escena.ts"
Cohesion: 0.06
Nodes (41): PiezaWeb, 2026-12-20 (noche) · Las técnicas de guitarra se ven en 3D, Tecnica, conTecnicas(), Alineacion, alinear(), cruz(), ejesPrincipales() (+33 more)

### Community 164 - "plan.ts"
Cohesion: 0.38
Nodes (5): comparar(), Local, Plan, planear(), Remota

### Community 165 - "Piano"
Cohesion: 0.19
Nodes (3): cadenaMaestra(), VOLUMEN_EXTRA, Piano

### Community 167 - "Nube.kt"
Cohesion: 0.52
Nodes (4): Local, planear(), Remota, NubeTest

### Community 168 - "Icono"
Cohesion: 0.16
Nodes (7): BotonGrabar(), Consejos(), EstadoGrabacion(), GrabadoraMic, MicrofonoPantalla(), Onda(), rememberPedirNotificaciones()

### Community 169 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, compile, dev, dist, electron:get, typecheck

### Community 170 - "ref_node_fs"
Cohesion: 0.19
Nodes (6): androidEnv, r, r, { version }, outDir, [width = 1920, height = 1080, fps = 60]

### Community 171 - "notation/src/index.ts"
Cohesion: 0.06
Nodes (51): 2026-11-18 (tarde) · Pedidos de Jacobo tras probar la app, posiciones(), BarraEdicion, Edicion, editar(), estilosEditor(), FIGURAS, hacerSeleccionable() (+43 more)

### Community 172 - "Estado"
Cohesion: 0.50
Nodes (4): Estado, Codigo, Dentro, Fuera

### Community 174 - "muestras.mjs"
Cohesion: 0.26
Nodes (11): BATERIA, bateria(), CAPAS_BATERIA, convertir(), cuerdas(), DESTINO, leerSfz(), nombreNota() (+3 more)

### Community 175 - ".asignar"
Cohesion: 0.21
Nodes (6): Bateria, Forma, Guitarra, Pieza, Posicion, InstrumentosTest

### Community 176 - "render/src/index.ts"
Cohesion: 0.17
Nodes (13): Vista, VISTAS, ADR-0006, Paleta, paletaDe(), PALETAS, VisualSettings, DEFAULT_THEME (+5 more)

### Community 177 - "asignarTrastes"
Cohesion: 0.10
Nodes (28): HIHAT_ABIERTO, PiezaBateria, PIEZAS_BATERIA, POR_NOTA, Afinacion, AFINACIONES, agrupar(), asignarTrastes() (+20 more)

### Community 179 - "ServicioTrabajos.kt"
Cohesion: 0.08
Nodes (7): Estado, Exportacion, Fallo, Lista, Quieta, Trabajando, ServicioTrabajos

### Community 181 - "Pieza"
Cohesion: 0.07
Nodes (21): Origen, Audio, Microfono, Midi, Teclado, Pieza, Borrada, Cambio (+13 more)

### Community 188 - "Lo que queda (resumen al 2026-11-17)"
Cohesion: 0.12
Nodes (11): SeparadorTest, 2026-11-19 (tarde) · Todo al celular, video en segundo plano, separar instrumentos y compilados, App de Android NATIVA (decidido por Jacobo, 2026-11-17; construida el 2026-11-18, ADR-019, sin verificar en un celular), Decisiones de Jacobo abiertas, Lo que dijo Jacobo al probar la app nativa (2026-11-18), Lo que queda (resumen al 2026-11-17), Para que pruebe Jacobo, Para subir a Hugging Face (P15 y P21) (+3 more)

### Community 195 - "Exportador.kt"
Cohesion: 0.10
Nodes (4): Limitador, Exportador, Paquete, SuperficieGl

### Community 197 - "Plantilla"
Cohesion: 0.11
Nodes (18): 2026-11-16 · Fase 1 · Visualizador desde un MIDI, 2026-11-16 · Planeación, 2026-11-17 · Fase 4 · Manos y dedos, 2026-11-17 · Fase 5 · Audio a notas, 2026-11-17 · Fase 5 (continuación) · Piano con pedal, micrófono en vivo y Mamut Herd, 2026-11-17 · Fase 6 · Partitura, 2026-11-17 · Fase 8 · Apps de PC y Android, 2026-11-18 · Fase 8 · App de Android nativa (Kotlin + Compose) (+10 more)

### Community 198 - "edit.ts"
Cohesion: 0.23
Nodes (15): autoAssign(), hasNoHands(), mapNotes(), NoteMap, refinger(), removeNotes(), resizeNotes(), setFinger() (+7 more)

### Community 204 - "HojaVideo.kt"
Cohesion: 0.15
Nodes (3): guardarEdicion(), object@L150, HojaVideo

## Knowledge Gaps
- **83 isolated node(s):** `ADR-0018`, `./tsconfig.json`, `../../tsconfig.base.json`, `Presentacion`, `Partitura` (+78 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1157 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **60 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Lo que dijo Jacobo al probar la app nativa (2026-11-18)` connect `Lo que queda (resumen al 2026-11-17)` to `main.ts`, `PiezasViejasTest.kt`, `escena.ts`, `Nube.kt`, `Nota`, `Pieza`, `colores.ts`?**
  _High betweenness centrality (0.289) - this node is a cross-community bridge._
- **What connects `ADR-0018`, `./tsconfig.json`, `../../tsconfig.base.json` to the rest of the system?**
  _83 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ui/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08139534883720931 - nodes in this community are weakly interconnected._
- **Why does `NubeTest` connect `Nube.kt` to `Plantilla`, `Nota`, `Pieza`, `.dePieza`, `Lo que queda (resumen al 2026-11-17)`, `Teclado.kt`?**
  _High betweenness centrality (0.238) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `Pieza` connect `Pieza` to `PiezasViejasTest.kt`, `Exportador.kt`, `GrabarPantalla.kt`, `InicioPantalla.kt`, `Nube.kt`, `Nube`, `ExportarPantalla.kt`, `ServicioTrabajos.kt`, `Nota`, `.dePieza`, `Videos.kt`, `Secuencia`, `Teclado.kt`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06538461538461539 - nodes in this community are weakly interconnected._