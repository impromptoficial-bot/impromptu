# Graph Report - impromptu  (2026-12-17)

## Corpus Check
- 337 files · ~212,266 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 237 file(s) not represented in the graph (top: .flac 175, .css 37, .xml 8)

## Summary
- 3277 nodes · 7741 edges · 205 communities (139 shown, 66 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 173 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b45814d9`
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
- visualizer.ts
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
- Comun.kt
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
- midi/src/index.ts
- Estudio.tsx
- export/src/export.ts
- align.ts
- SettingsPanel.tsx
- transcribe/package.json
- transcribe/README.md
- MainActivity.kt
- model.ts
- InstrumentosTest.kt
- Take
- core/package.json
- desktop/package.json
- Sintes
- notation/package.json
- EstiloNota
- mobile/package.json
- CLAUDE.md — Impromptu (léelo SIEMPRE al empezar)
- DESIGN — Identidad de Impromptu
- LICENCIAS — qué se puede usar
- impromptu
- scripts
- EstiloNota.kt
- Flujos principales
- transkun/transcribe.ts
- notation/src/index.ts
- main.cts
- NoteEvent
- DetectorBateria
- Plantilla
- compilerOptions
- Estado
- Sampler
- Secuencia
- DECISIONES (ADRs)
- Transkun.kt
- compilerOptions
- Piano
- transcribe/tsconfig.json
- createNoteEvent
- Nota
- notation/tsconfig.json
- dev.mjs
- import.ts
- estilos-nota.ts
- Muestras
- web/vite.config.ts
- musicxml.ts
- AudioEngine
- LivePlayer
- GrabarPantalla.kt
- ServicioTrabajos.kt
- Nota
- .iniciar
- export/package.json
- MicrofonoPantalla.kt
- web/package.json
- practice/src/index.ts
- Transport
- Landing.tsx
- colores.ts
- BasicPitch
- InicioPantalla.kt
- store.ts
- instrumentos.ts
- file
- Impromptu
- LivePanel.tsx
- ExportDialog
- Conversiones
- demos-midi.mjs
- @impromptu/media@workspace:*
- @impromptu/notation@workspace:*
- audio/src/index.ts
- LineaDeLectura
- CopiarModelos
- render/src/index.ts
- Sintes
- @impromptu/transcribe@workspace:*
- transcribeStore.ts
- @playwright/test
- web/vite.config.ts
- opensheetmusicdisplay@2.2.1
- Pieza
- liveMic.ts
- Etapa
- transkun/worker.ts
- audio.ts
- Error: Impromptu se cierra en la cola de conversiones (índice -1)
- AvanceSuave
- .normalizar
- Icono
- main.ts
- PiezaPantalla.kt
- fingering.ts
- Pieza
- Instrument
- Conversiones.kt
- Theme.kt
- InstrumentosTest.kt
- HojaVideo.kt
- practice.test.ts
- Registro de bugs
- scripts
- object@L150
- muestras.mjs
- .asignar
- conInstrumento
- scene.test.ts
- align.test.ts
- Formato
- @impromptu/export@workspace:*
- Separador.kt
- @impromptu/render@workspace:*
- Lo que queda (resumen al 2026-11-17)
- LEEME.md
- Exportador.kt
- bateria.ts
- edit.ts

## God Nodes (most connected - your core abstractions)
1. `Visualizer` - 66 edges
2. `createNoteEvent()` - 60 edges
3. `Estudio()` - 55 edges
4. `useStudio` - 52 edges
5. `Take` - 51 edges
6. `NoteEvent` - 50 edges
7. `Button()` - 47 edges
8. `Nota` - 45 edges
9. `createTrack()` - 41 edges
10. `createTake()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `2026-11-17 · Fase 5 · Audio a notas` --references--> `transcribe()`  [INFERRED]
  docs/BITACORA.md → packages/transcribe/src/transcribe.ts
- `ADR-011 · Líneas de compás y pulso en el visualizador` --references--> `beatGrid()`  [INFERRED]
  docs/DECISIONES.md → packages/core/src/meter.ts
- `Lo que dijo Jacobo al probar la app nativa (2026-11-18)` --references--> `GrupoTest`  [INFERRED]
  docs/PENDIENTES.md → apps/mobile/app/src/test/java/com/mamutherd/impromptu/GrupoTest.kt
- `Lo que dijo Jacobo al probar la app nativa (2026-11-18)` --references--> `SeparadorTest`  [INFERRED]
  docs/PENDIENTES.md → apps/mobile/app/src/test/java/com/mamutherd/impromptu/SeparadorTest.kt
- `Lo que dijo Jacobo al probar la app nativa (2026-11-18)` --references--> `TecnicasTest`  [INFERRED]
  docs/PENDIENTES.md → apps/mobile/app/src/test/java/com/mamutherd/impromptu/TecnicasTest.kt

## Import Cycles
- None detected.

## Communities (205 total, 66 thin omitted)

### Community 0 - "ui/src/index.ts"
Cohesion: 0.08
Nodes (24): COLORES, Componentes(), Formato, FORMATOS, Muestra(), Pestana, PESTANAS, Seccion() (+16 more)

### Community 1 - "separar/worker.ts"
Cohesion: 0.22
Nodes (18): BINS, cuadrosDe(), espectroCuadro(), F, Fft, HOP, mascara(), N_FFT (+10 more)

### Community 2 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, @impromptu/core@workspace:*, @impromptu/practice@workspace:*, @impromptu/ui@workspace:*, lucide-react@catalog:, react@catalog:, react-dom@catalog:, react-router@catalog: (+6 more)

### Community 3 - "package.json"
Cohesion: 0.09
Nodes (28): description, devDependencies, eslint@catalog:, @eslint/js@catalog:, eslint-plugin-react-hooks@catalog:, globals@catalog:, @playwright/test@catalog:, prettier@catalog: (+20 more)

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

### Community 14 - "visualizer.ts"
Cohesion: 0.12
Nodes (20): CameraState, CameraVideo, Beat, KeyboardCalibration, rasgueos(), frameLayout(), COLOR_BAQUETA, installLabelFont() (+12 more)

### Community 15 - "media/package.json"
Cohesion: 0.13
Nodes (17): dependencies, @impromptu/core@workspace:*, description, devDependencies, typescript@catalog:, vitest@catalog:, exports, @impromptu/core (+9 more)

### Community 16 - "midi/package.json"
Cohesion: 0.11
Nodes (20): dependencies, @impromptu/core@workspace:*, midi-file@catalog:, description, devDependencies, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+12 more)

### Community 17 - "render/package.json"
Cohesion: 0.12
Nodes (18): dependencies, @impromptu/core@workspace:*, pixi.js@catalog:, description, devDependencies, typescript@catalog:, vitest@catalog:, exports (+10 more)

### Community 18 - "transcribe/src/index.ts"
Cohesion: 0.11
Nodes (29): NotesOptions, RawNote, PARTE_DE, SepararEtapa, separarInstrumento(), SepararMessage, SepararRequest, DEFAULT_PARAMS (+21 more)

### Community 19 - "Visualizer"
Cohesion: 0.09
Nodes (11): Rasgueo, VisualSettings, hexToNumber(), azar(), hashId(), labelFor(), lighten(), luminance() (+3 more)

### Community 20 - "Celular.tsx"
Cohesion: 0.09
Nodes (35): onMenuAction(), lockOrientation(), Celular(), Girar(), Grabando(), Inicio(), Miniatura(), Mode (+27 more)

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
Cohesion: 0.14
Nodes (5): Control, EventoMidi, Off, On, Teclado

### Community 31 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, framework, headers, installCommand, outputDirectory, rewrites, $schema

### Community 32 - "Comun.kt"
Cohesion: 0.12
Nodes (24): AjustesPantalla(), ColaConversiones(), FilaEsperando(), FilaTrabajando(), relojDeCuadros(), Avance(), Confirmar(), Encabezado() (+16 more)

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

### Community 48 - "midi/src/index.ts"
Cohesion: 0.17
Nodes (14): KeyboardRange, applyCurve(), LiveEvent, normalizeMessage(), DeviceProfile, GENERIC_PROFILE, profileFor(), PROFILES (+6 more)

### Community 54 - "Estudio.tsx"
Cohesion: 0.10
Nodes (36): requestConvertAudio(), Ajustes(), ASPECTS, ESCUCHAR, Estudio(), NOMBRE_HOJA, ScoreTab, SPEEDS (+28 more)

### Community 55 - "export/src/export.ts"
Cohesion: 0.21
Nodes (26): chooseFormat(), DecodedFrame, ExportError, ExportFailure, ExportOptions, ExportProgress, ExportResult, exportVideo() (+18 more)

### Community 56 - "align.ts"
Cohesion: 0.26
Nodes (15): BUG-001 · El audio propio y el video se sincronizaban con el desfase al revés, align(), alignAudioToNotes(), Alignment, alignNear(), audioChroma(), audioOnsets(), chromaLag() (+7 more)

### Community 57 - "SettingsPanel.tsx"
Cohesion: 0.10
Nodes (23): useAudio, AFINACIONES_UI, BACKGROUNDS, BRILLO_DE, CalidadDelPiano(), CALIDADES, ESTILOS_TECLADO, HAND_SIZES (+15 more)

### Community 60 - "transcribe/package.json"
Cohesion: 0.08
Nodes (32): dependencies, @impromptu/core@workspace:*, onnxruntime-web@1.31.1, @spotify/basic-pitch@1.0.1, @tensorflow/tfjs@3.21.0, description, devDependencies, @impromptu/audio@workspace:* (+24 more)

### Community 62 - "MainActivity.kt"
Cohesion: 0.06
Nodes (14): Ajustes, App(), Exportar, Grabar, importarMidi(), Inicio, MainActivity, Microfono (+6 more)

### Community 63 - "model.ts"
Cohesion: 0.10
Nodes (30): note(), pedalDownRanges(), rangeAt(), resolveVoices(), KEYBOARD_61, NoteInput, takeEnd(), ADR-0003 (+22 more)

### Community 65 - "Take"
Cohesion: 0.12
Nodes (18): Vista, VISTAS, DEMO_PIECES, demoPieces, describeWarning(), LOCAL_PIECES, localPieces, OpenedTake (+10 more)

### Community 66 - "core/package.json"
Cohesion: 0.15
Nodes (14): description, devDependencies, typescript@catalog:, vitest@catalog:, exports, typescript, vitest, name (+6 more)

### Community 67 - "desktop/package.json"
Cohesion: 0.05
Nodes (38): build, appId, copyright, directories, extraResources, files, nsis, productName (+30 more)

### Community 68 - "Sintes"
Cohesion: 0.22
Nodes (7): Sintes, Timbre, Acero, Bajo, Electrica, Nylon, Voz

### Community 69 - "notation/package.json"
Cohesion: 0.11
Nodes (21): dependencies, @impromptu/core@workspace:*, description, devDependencies, @impromptu/midi@workspace:*, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+13 more)

### Community 70 - "EstiloNota"
Cohesion: 0.09
Nodes (17): Grupo, Convertidas, Grabadas, Midi, Todo, Videos, EstiloNota, Bloque (+9 more)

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
Cohesion: 0.26
Nodes (6): aclarar(), conAlfa(), frac(), oscurecer(), Paleta, PintorNotas

### Community 79 - "Flujos principales"
Cohesion: 0.40
Nodes (5): En vivo y OBS, Exportar video, Flujos principales, Grabar en vivo, Transcripción (fase 5)

### Community 80 - "transkun/transcribe.ts"
Cohesion: 0.29
Nodes (7): PEDAL_OF, toRate(), transcribeTranskun(), TRANSKUN_RATE, TranskunStage, TranskunMessage, TranskunRequest

### Community 81 - "notation/src/index.ts"
Cohesion: 0.06
Nodes (53): 2026-11-18 (tarde) · Pedidos de Jacobo tras probar la app, posiciones(), Instrument, BarraEdicion, Edicion, editar(), estilosEditor(), FIGURAS (+45 more)

### Community 82 - "main.cts"
Cohesion: 0.29
Nodes (8): createSplash(), createWindow(), ADR-0018, inside(), ISOLATION, menu(), send(), serve()

### Community 83 - "NoteEvent"
Cohesion: 0.12
Nodes (5): liveNow(), LiveSession, Clicker, Recorder, toMicro()

### Community 84 - "DetectorBateria"
Cohesion: 0.21
Nodes (4): Bandas, DetectorBateria, Golpe, InstrumentosTest

### Community 85 - "Plantilla"
Cohesion: 0.15
Nodes (12): 2026-11-16 · Fase 1 · Visualizador desde un MIDI, 2026-11-16 · Planeación, 2026-11-17 · Fase 4 · Manos y dedos, 2026-11-17 · Fase 5 · Audio a notas, 2026-11-17 · Fase 5 (continuación) · Piano con pedal, micrófono en vivo y Mamut Herd, 2026-11-17 · Fase 6 · Partitura, 2026-11-17 · Fase 8 · Apps de PC y Android, 2026-11-18 · Fase 8 · App de Android nativa (Kotlin + Compose) (+4 more)

### Community 86 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, types, verbatimModuleSyntax, extends, include, ../../tsconfig.base.json

### Community 87 - "Estado"
Cohesion: 0.24
Nodes (7): Bajando, Estado, Fallo, Instalacion, Lista, PreparandoIa, Quieta

### Community 88 - "Sampler"
Cohesion: 0.15
Nodes (6): Salamander, Sampler, Voz, Avance, Ia, Sonido

### Community 89 - "Secuencia"
Cohesion: 0.13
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
Cohesion: 0.10
Nodes (19): ADR-009 · Piano propio con Web Audio en lugar de `@tonejs/piano`, cadenaMaestra(), VOLUMEN_EXTRA, ActiveVoice, LoadProgress, MAX_VOICES, PANEL_SUSTAIN_MAX, Piano (+11 more)

### Community 94 - "transcribe/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 95 - "createNoteEvent"
Cohesion: 0.11
Nodes (30): CHORDS, createDemoBateria(), createDemoGuitarra(), createDemoPiece(), MELODY, piece(), tomaDeGolpes(), createDemoTake() (+22 more)

### Community 97 - "Nota"
Cohesion: 0.23
Nodes (3): esNegra(), Opciones, Renderizador

### Community 98 - "notation/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 99 - "dev.mjs"
Cohesion: 0.12
Nodes (11): electron, require, desktopEnv, inherited, installer, r, require, androidEnv (+3 more)

### Community 100 - "import.ts"
Cohesion: 0.10
Nodes (20): IdFactory, sortPedals(), importMidi(), ImportOptions, instrumentoDePista(), MAJOR_KEYS, meterAndKey(), MINOR_KEYS (+12 more)

### Community 101 - "estilos-nota.ts"
Cohesion: 0.12
Nodes (18): aclarar(), Ctx, DELGADEZ, dibujar(), esEstiloNuevo(), EstiloNuevo, ESTILOS_NUEVOS, fract() (+10 more)

### Community 102 - "Muestras"
Cohesion: 0.31
Nodes (5): BancoGrabado, Capa, Manifiesto, Muestras, Zona

### Community 103 - "web/vite.config.ts"
Cohesion: 0.17
Nodes (6): @vitejs/plugin-react@catalog:, brandDir, CARPETAS_SONIDO, isolation, sonidosDir, @vitejs/plugin-react

### Community 104 - "musicxml.ts"
Cohesion: 0.11
Nodes (28): PiezaBateria, piezaDeNota(), PIEZAS_BATERIA, POR_NOTA, Afinacion, AFINACIONES, agrupar(), asignarTrastes() (+20 more)

### Community 105 - "AudioEngine"
Cohesion: 0.15
Nodes (6): AudioEngine, lowerBound(), avisarDescarga(), terminarDescarga(), takeVoices(), Voice

### Community 106 - "LivePlayer"
Cohesion: 0.16
Nodes (4): 2026-11-16 · Fase 2 · Teclado en vivo, pedales y modo en vivo, LivePlayer, Strikeable, LiveVoiceHandle

### Community 107 - "GrabarPantalla.kt"
Cohesion: 0.07
Nodes (8): HojaEnVivo(), object@L218, WebViewClient, BarraVideo(), compartirArchivo(), compartirTexto(), PartituraPantalla(), WebViewClient

### Community 109 - "Nota"
Cohesion: 0.17
Nodes (8): Nota, Estado, Manos, Tecnicas, Golpe, Rasgueo, ManosYRasgueoTest, TecnicasTest

### Community 110 - ".iniciar"
Cohesion: 0.22
Nodes (6): Estado, Exportacion, Fallo, Lista, Quieta, Trabajando

### Community 111 - "export/package.json"
Cohesion: 0.11
Nodes (22): dependencies, @impromptu/audio@workspace:*, @impromptu/core@workspace:*, @impromptu/render@workspace:*, mediabunny@catalog:, description, devDependencies, typescript@catalog: (+14 more)

### Community 112 - "MicrofonoPantalla.kt"
Cohesion: 0.06
Nodes (4): notasCayendo(), PresentacionPantalla(), Punto(), Iconos

### Community 113 - "web/package.json"
Cohesion: 0.20
Nodes (9): @impromptu/audio@workspace:*, @impromptu/midi@workspace:*, description, @impromptu/audio, @impromptu/midi, name, private, type (+1 more)

### Community 114 - "practice/src/index.ts"
Cohesion: 0.14
Nodes (10): PracticeState, rebuild(), 2026-11-17 · Fase 7 · Tutoriales y práctica, ADR-017 · Tutorial: modo espera, mano que se practica y pedal grande, FingeringOptions, HandSize, PracticeChord, practiceChords() (+2 more)

### Community 116 - "Landing.tsx"
Cohesion: 0.08
Nodes (36): MAMUT_HERD, MamutHerdSello(), PROPORCION, abrirPantalla(), connectDesktopMenu(), DesktopBridge, isDesktop(), MenuAction (+28 more)

### Community 117 - "colores.ts"
Cohesion: 0.14
Nodes (20): ColorField(), PARTES, Props, Lo que dijo Jacobo al probar la app nativa (2026-11-18), aHex(), AjustesColor, ARCOIRIS_12, colorSegunModo() (+12 more)

### Community 119 - "InicioPantalla.kt"
Cohesion: 0.09
Nodes (11): VideoGuardado, Videos, BotonIcono(), Accion(), EstadoTeclado(), FilaPieza(), FilaVideo(), InicioPantalla() (+3 more)

### Community 120 - "store.ts"
Cohesion: 0.07
Nodes (46): fmt(), QUALITY_TEXT, CalibrateDialog(), NAMES, noteName(), PitchField(), Step, STEPS (+38 more)

### Community 121 - "instrumentos.ts"
Cohesion: 0.15
Nodes (17): ADR-003 · Modelo de datos con mano, dedo, pedal e instrumento desde el inicio, NoteEvent, Track, Baqueta, baquetas(), PIES, PLATILLOS, Carriles (+9 more)

### Community 123 - "Impromptu"
Cohesion: 0.10
Nodes (9): Banco, Impromptu, Instrumento, Bajo, Bateria, Guitarra, Piano, Modelo (+1 more)

### Community 124 - "LivePanel.tsx"
Cohesion: 0.11
Nodes (32): startCameraRecording(), stopCameraRecording(), InsigniaInstrumento(), LiveState, MidiStatus, readRecordMic(), refreshTakes(), useLive (+24 more)

### Community 125 - "ExportDialog"
Cohesion: 0.09
Nodes (33): download(), Meter, METERS, ScoreTab(), SOURCE_TEXT, VISTAS_TAB, Burbuja(), ASPECTS (+25 more)

### Community 126 - "Conversiones"
Cohesion: 0.15
Nodes (4): AvanceSuave, Conversiones, Terminada, TrabajoConversion

### Community 127 - "demos-midi.mjs"
Cohesion: 0.17
Nodes (12): acordes, bajo, funk, guitarra, guitarraMelodia, melodia, midi(), piezas (+4 more)

### Community 130 - "audio/src/index.ts"
Cohesion: 0.16
Nodes (20): archivosDe(), Banco, bancoDe(), CapaBateria, golpeBateria(), Manifiesto, zonas, ZonaCuerda (+12 more)

### Community 131 - "LineaDeLectura"
Cohesion: 0.13
Nodes (9): aRedondas(), CursorOsmd, FinesDeRenglon, leerRecorrido(), LineaDeLectura, posicionEn(), PuntoCursor, fines (+1 more)

### Community 132 - "CopiarModelos"
Cohesion: 0.10
Nodes (7): CopiarModelos, compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 133 - "render/src/index.ts"
Cohesion: 0.12
Nodes (22): ADR-0006, calibratedKeyboard(), calibratedKeyLine(), coverRect(), VideoRect, BLACK, BLACK_LENGTH, BLACK_OFFSET (+14 more)

### Community 136 - "transcribeStore.ts"
Cohesion: 0.13
Nodes (15): avances, Conversion, mb(), Model, nextAudioName(), NOMBRE_INSTRUMENTO, pendientes, PIANO_MODEL_URL (+7 more)

### Community 137 - "@playwright/test"
Cohesion: 0.07
Nodes (5): @playwright/test, brand, outDir, [width = 1920, height = 1080, fps = 60], Escucha

### Community 139 - "web/vite.config.ts"
Cohesion: 0.13
Nodes (15): devDependencies, @types/node@catalog:, @types/react@catalog:, @types/react-dom@catalog:, typescript@catalog:, vite@catalog:, vite-plugin-pwa@catalog:, vitest@catalog: (+7 more)

### Community 141 - "Pieza"
Cohesion: 0.12
Nodes (10): Pedal, TipoPedal, Sostenuto, Sustain, UnaCorda, Formato, Leido, Smf (+2 more)

### Community 149 - "Etapa"
Cohesion: 0.16
Nodes (11): Etapa, Armando, Descargando, Escuchando, Esperando, Leyendo, Preparando, Separando (+3 more)

### Community 152 - "transkun/worker.ts"
Cohesion: 0.20
Nodes (19): continuousBernoulliMean(), finishEvents(), Interval, mergeSegment(), segmentNotes(), TkNote, viterbiBackward(), fft() (+11 more)

### Community 155 - "audio.ts"
Cohesion: 0.15
Nodes (13): BackgroundChoice, BACKGROUNDS, EnVivo(), TO_BACKGROUND, AudioState, AudioStatus, engine, NOMBRE_BANCO (+5 more)

### Community 156 - "Error: Impromptu se cierra en la cola de conversiones (índice -1)"
Cohesion: 0.40
Nodes (4): Arreglo sugerido, Causa (probable), El error, Error: Impromptu se cierra en la cola de conversiones (índice -1)

### Community 157 - "AvanceSuave"
Cohesion: 0.29
Nodes (4): AvanceSuave, fraseDeEspera(), FRASES, textoRestante()

### Community 159 - "Icono"
Cohesion: 0.11
Nodes (8): BotonGrabar(), Consejos(), EstadoGrabacion(), GrabadoraMic, MicrofonoPantalla(), Onda(), rememberPedirNotificaciones(), Icono()

### Community 160 - "main.ts"
Cohesion: 0.06
Nodes (15): aplicar(), aTake(), baseMs, compasActual, dibujar(), elegir(), enVivo(), futuro (+7 more)

### Community 161 - "PiezaPantalla.kt"
Cohesion: 0.13
Nodes (6): formatoTiempo(), BarraTiempo(), ColorConNumeros(), Lienzo(), PanelDiseno(), PiezaPantalla()

### Community 163 - "fingering.ts"
Cohesion: 0.21
Nodes (14): ADR-0012, Finger, chordOptions(), FINGERS, isBlack(), linkCost(), ownCost(), placementCost() (+6 more)

### Community 164 - "Pieza"
Cohesion: 0.12
Nodes (7): Origen, Audio, Microfono, Midi, Teclado, Pieza, Piezas

### Community 165 - "Instrument"
Cohesion: 0.18
Nodes (12): beatAt(), beatGrid(), tempoAt(), TempoPoint, exportMidi(), noteEvents(), PEDAL_CC, pedalEvents() (+4 more)

### Community 166 - "Conversiones.kt"
Cohesion: 0.09
Nodes (3): Decodificar, Floats, Pcm

### Community 170 - "practice.test.ts"
Cohesion: 0.24
Nodes (9): Hand, alcance(), avg(), Estado, HandOptions, separateHands(), fixtures, melody() (+1 more)

### Community 171 - "Registro de bugs"
Cohesion: 0.18
Nodes (10): sonidos(), BUG-002 · Celular: al cancelar la conversión de una grabación, la app se queda "grabando" y se traba, BUG-003 · Celular: no hay un botón claro para volver, y el "atrás" de Android cierra la app, BUG-004 · Celular: la app se cierra al convertir una grabación, BUG-005 · Celular: el video exportado sale con el audio corrido (~2 s), BUG-006 · La tablatura del bajo salía con 6 líneas y las notas en cuerdas equivocadas, BUG-007 · En la web, la batería grabada nunca se escuchaba (sonaba la sintetizada), BUGS — trampas conocidas y registro (+2 more)

### Community 172 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, brand:icons, build, dev, e2e, format, intro:mp4, lint (+2 more)

### Community 174 - "muestras.mjs"
Cohesion: 0.26
Nodes (11): BATERIA, bateria(), CAPAS_BATERIA, convertir(), cuerdas(), DESTINO, leerSfz(), nombreNota() (+3 more)

### Community 175 - ".asignar"
Cohesion: 0.36
Nodes (5): Bateria, Forma, Guitarra, Pieza, Posicion

### Community 176 - "conInstrumento"
Cohesion: 0.25
Nodes (7): conInstrumento(), Tecnica, BEND_MINIMO, conTecnicas(), LIGADO, SIMBOLO_TECNICA, n()

### Community 177 - "scene.test.ts"
Cohesion: 0.14
Nodes (18): KeyboardLayout, BASE_LOOKAHEAD, Direction, forEachNoteIn(), FrameLayout, isSounding(), lowerBound(), noteRect() (+10 more)

### Community 178 - "align.test.ts"
Cohesion: 0.33
Nodes (5): CHROMA_HOP, note(), NOTES(), PITCHES, STARTS

### Community 182 - "Formato"
Cohesion: 0.50
Nodes (4): Formato, Cuadrado, Horizontal, Vertical

### Community 188 - "Lo que queda (resumen al 2026-11-17)"
Cohesion: 0.22
Nodes (8): App de Android NATIVA (decidido por Jacobo, 2026-11-17; construida el 2026-11-18, ADR-019, sin verificar en un celular), Decisiones de Jacobo abiertas, Lo que queda (resumen al 2026-11-17), Para que pruebe Jacobo, Para subir a Hugging Face (P15 y P21), Pedidos de Jacobo después de probar las apps (2026-11-17), PENDIENTES — decisiones e insumos de Jacobo, Por construir

### Community 195 - "Exportador.kt"
Cohesion: 0.09
Nodes (4): Limitador, Exportador, Paquete, SuperficieGl

### Community 199 - "bateria.ts"
Cohesion: 0.39
Nodes (7): Bandas, bandas(), caida(), detectarBateria(), fft(), Golpe, golpesEnBanda()

### Community 208 - "edit.ts"
Cohesion: 0.26
Nodes (13): autoAssign(), hasNoHands(), mapNotes(), NoteMap, refinger(), removeNotes(), resizeNotes(), setFinger() (+5 more)

## Knowledge Gaps
- **78 isolated node(s):** `Sustain`, `Sostenuto`, `UnaCorda`, `Teclado`, `Microfono` (+73 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1128 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **66 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Lo que dijo Jacobo al probar la app nativa (2026-11-18)` connect `colores.ts` to `InstrumentosTest.kt`, `LineaDeLectura`, `EstiloNota`, `Nota`, `conInstrumento`, `Lo que queda (resumen al 2026-11-17)`?**
  _High betweenness centrality (0.247) - this node is a cross-community bridge._
- **What connects `Sustain`, `Sostenuto`, `UnaCorda` to the rest of the system?**
  _78 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ui/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07678075855689177 - nodes in this community are weakly interconnected._
- **Why does `GrupoTest` connect `EstiloNota` to `colores.ts`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `SeparadorTest` connect `InstrumentosTest.kt` to `colores.ts`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09425287356321839 - nodes in this community are weakly interconnected._