# Graph Report - impromptu  (2026-12-23)

## Corpus Check
- 382 files · ~249,861 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 255 file(s) not represented in the graph (top: .flac 175, .css 38, .mid 9)

## Summary
- 3651 nodes · 8616 edges · 203 communities (148 shown, 55 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 167 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cdac73cc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ui/src/index.ts
- audio.ts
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
- ExportDialog.tsx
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
- core/src/index.ts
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
- musicxml.ts
- transcribe/src/index.ts
- export/src/export.ts
- LivePlayer
- SettingsPanel.tsx
- transcribe/package.json
- transcribe/README.md
- NoteEvent
- ScoreTab.tsx
- core/src/index.ts
- render/src/index.ts
- core/package.json
- desktop/package.json
- build
- notation/package.json
- ExportarPantalla.kt
- mobile/package.json
- CLAUDE.md — Impromptu (léelo SIEMPRE al empezar)
- DESIGN — Identidad de Impromptu
- LICENCIAS — qué se puede usar
- impromptu
- scripts
- EstiloNota.kt
- Flujos principales
- Comun.kt
- scene.test.ts
- main.cts
- MainActivity.kt
- DECISIONES (ADRs)
- Instrumento
- compilerOptions
- Estado
- Nota
- Secuencia
- Guitarra3D
- Transkun.kt
- compilerOptions
- piano.ts
- transcribe/tsconfig.json
- createNoteEvent
- Nota
- notation/tsconfig.json
- dev.mjs
- Estudio.tsx
- estilos-nota.ts
- PiezaPantalla.kt
- web/vite.config.ts
- BasicPitch
- AudioEngine
- EstiloNota
- store.ts
- Etapa
- Icono
- .aMono
- transkun/worker.ts
- actualizar.cts
- geometria.ts
- ExportarPantalla.kt
- Plantilla
- Landing.tsx
- colores.ts
- separar/worker.ts
- core/src/index.ts
- Components.kt
- trabajos.ts
- Take
- InicioPantalla.kt
- Celular.tsx
- fingering.ts
- Conversiones
- demos-midi.mjs
- main.ts
- audio/src/index.ts
- audio/src/index.ts
- hornear.py
- CopiarModelos
- piano.mjs
- trasteX
- sintes.ts
- HojaVideo.kt
- @playwright/test
- web/vite.config.ts
- Nube
- InstrumentosTest.kt
- Lo que queda (resumen al 2026-11-17)
- volumen.ts
- transcribeStore.ts
- web/package.json
- Error: Impromptu se cierra en la cola de conversiones (índice -1)
- Sampler
- alinear.ts
- DetectorBateria
- escena.ts
- Teclado.kt
- JavascriptInterface
- rasgueos3d.ts
- notation/src/index.ts
- Sampler
- muestras.mjs
- .asignar
- Estado
- MicrofonoPantalla.kt
- Impromptu
- Pieza
- .construirProvisional
- Separador.kt
- @impromptu/core@workspace:*
- @impromptu/export@workspace:*
- PiezasViejasTest.kt
- @impromptu/notation@workspace:*
- @impromptu/practice@workspace:*
- @impromptu/transcribe@workspace:*
- @impromptu/ui@workspace:*
- react-dom
- LEEME.md
- Exportador.kt
- .normalizar
- liveMic.ts
- AvanceSuave
- bateria.ts
- mobile/tsconfig.json
- guitarras3d/LEEME.md
- plan.ts
- scripts
- main.ts
- cadenaMaestra

## God Nodes (most connected - your core abstractions)
1. `Visualizer` - 63 edges
2. `createNoteEvent()` - 62 edges
3. `Estudio()` - 55 edges
4. `useStudio` - 52 edges
5. `NoteEvent` - 50 edges
6. `Take` - 49 edges
7. `Nota` - 48 edges
8. `createTrack()` - 43 edges
9. `Button()` - 42 edges
10. `createTake()` - 40 edges

## Surprising Connections (you probably didn't know these)
- `2026-12-20 · Cuenta y nube (Supabase) y piano "estudio" (pedido 69)` --references--> `NubeTest`  [INFERRED]
  docs/BITACORA.md → apps/mobile/app/src/test/java/com/mamutherd/impromptu/NubeTest.kt
- `2026-11-17 · Fase 5 · Audio a notas` --references--> `transcribe()`  [INFERRED]
  docs/BITACORA.md → packages/transcribe/src/transcribe.ts
- `ADR-011 · Líneas de compás y pulso en el visualizador` --references--> `beatGrid()`  [INFERRED]
  docs/DECISIONES.md → packages/core/src/meter.ts
- `2026-12-20 · La guitarra 3D por fin funciona: notas cayendo, cuerdas que vibran y la Negra sin deslumbrar` --references--> `asignarTrastes()`  [INFERRED]
  docs/BITACORA.md → packages/core/src/guitar.ts
- `2026-12-20 · Release v0.2.0 en GitHub, actualizador, piano solo cuando se usa y cámara de guitarra tipo Whammy` --references--> `ActualizadorTest`  [INFERRED]
  docs/BITACORA.md → apps/mobile/app/src/test/java/com/mamutherd/impromptu/ActualizadorTest.kt

## Import Cycles
- None detected.

## Communities (203 total, 55 thin omitted)

### Community 0 - "ui/src/index.ts"
Cohesion: 0.08
Nodes (23): COLORES, Componentes(), Formato, FORMATOS, Muestra(), Pestana, PESTANAS, Seccion() (+15 more)

### Community 1 - "audio.ts"
Cohesion: 0.08
Nodes (25): AudioState, AudioStatus, NOMBRE_BANCO, PIANO_ESTUDIO_URL, AudioSection(), fmt(), openOwnAudio(), QUALITY_TEXT (+17 more)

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

### Community 14 - "ExportDialog.tsx"
Cohesion: 0.09
Nodes (9): ASPECTS, ExportDialog(), PHASES, RATES, RESOLUTIONS, State, ExportPreview(), PROPORCION (+1 more)

### Community 15 - "media/package.json"
Cohesion: 0.13
Nodes (17): dependencies, @impromptu/core@workspace:*, description, devDependencies, typescript@catalog:, vitest@catalog:, exports, @impromptu/core (+9 more)

### Community 16 - "midi/package.json"
Cohesion: 0.11
Nodes (20): dependencies, @impromptu/core@workspace:*, midi-file@catalog:, description, devDependencies, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+12 more)

### Community 17 - "render/package.json"
Cohesion: 0.10
Nodes (22): dependencies, @impromptu/core@workspace:*, pixi.js@catalog:, three@0.187.0, description, devDependencies, @types/three@0.187.0, typescript@catalog: (+14 more)

### Community 18 - "transcribe/src/index.ts"
Cohesion: 0.16
Nodes (19): DEFAULT_PARAMS, dropWorker(), getWorker(), isTranscriberReady(), prepareTranscriber(), queue, runSamples(), send() (+11 more)

### Community 19 - "Visualizer"
Cohesion: 0.09
Nodes (11): Rasgueo, VisualSettings, hexToNumber(), azar(), hashId(), labelFor(), lighten(), luminance() (+3 more)

### Community 20 - "Celular.tsx"
Cohesion: 0.08
Nodes (36): lockOrientation(), Ajustes(), Celular(), Girar(), Grabando(), Inicio(), Miniatura(), Mode (+28 more)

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
Cohesion: 0.12
Nodes (10): Pedal, TipoPedal, Sostenuto, Sustain, UnaCorda, Formato, Leido, Smf (+2 more)

### Community 31 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, framework, headers, installCommand, outputDirectory, rewrites, $schema

### Community 32 - "core/src/index.ts"
Cohesion: 0.09
Nodes (29): IdFactory, importMidi(), ImportOptions, ImportResult, ImportWarning, instrumentoDePista(), MAJOR_KEYS, meterAndKey() (+21 more)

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

### Community 48 - "musicxml.ts"
Cohesion: 0.13
Nodes (25): 2026-12-20 · La guitarra 3D por fin funciona: notas cayendo, cuerdas que vibran y la Negra sin deslumbrar, Afinacion, AFINACIONES, agrupar(), asignarTrastes(), Forma, formas(), manosPara() (+17 more)

### Community 54 - "transcribe/src/index.ts"
Cohesion: 0.18
Nodes (14): curvaDeNota(), NotesOptions, RawNote, rawToNotes(), takeFromTranscription(), separarInstrumento(), TranscriptionCancelled, PEDAL_OF (+6 more)

### Community 55 - "export/src/export.ts"
Cohesion: 0.08
Nodes (52): ADR-0004, dependencies, @impromptu/audio@workspace:*, @impromptu/core@workspace:*, @impromptu/render@workspace:*, mediabunny@catalog:, description, devDependencies (+44 more)

### Community 56 - "LivePlayer"
Cohesion: 0.19
Nodes (3): 2026-11-16 · Fase 2 · Teclado en vivo, pedales y modo en vivo, LivePlayer, Strikeable

### Community 57 - "SettingsPanel.tsx"
Cohesion: 0.07
Nodes (32): useAudio, DE_ENTRADA, guardarAbierta(), leerAbiertas(), Opciones(), Seccion(), SeccionProps, AFINACIONES_UI (+24 more)

### Community 60 - "transcribe/package.json"
Cohesion: 0.09
Nodes (27): dependencies, @impromptu/core@workspace:*, onnxruntime-web@1.31.1, @spotify/basic-pitch@1.0.1, @tensorflow/tfjs@3.21.0, description, devDependencies, @impromptu/audio@workspace:* (+19 more)

### Community 62 - "NoteEvent"
Cohesion: 0.08
Nodes (42): PiezaWeb, StudioState, ADR-0003, ADR-0020, 2026-12-20 (noche) · Las técnicas de guitarra se ven en 3D, ADR-003 · Modelo de datos con mano, dedo, pedal e instrumento desde el inicio, Voice, KEYBOARD_61 (+34 more)

### Community 63 - "ScoreTab.tsx"
Cohesion: 0.12
Nodes (21): download(), Meter, METERS, ScoreTab(), SOURCE_TEXT, VISTAS_TAB, midiFileName(), saveMidi() (+13 more)

### Community 64 - "core/src/index.ts"
Cohesion: 0.11
Nodes (6): startCameraRecording(), liveNow(), LiveSession, LiveEvent, WebMidiError, WebMidiInput

### Community 65 - "render/src/index.ts"
Cohesion: 0.10
Nodes (32): ADR-0006, Baqueta, calibratedKeyboard(), calibratedKeyLine(), coverRect(), VideoRect, Carriles, carriles() (+24 more)

### Community 66 - "core/package.json"
Cohesion: 0.15
Nodes (14): description, devDependencies, typescript@catalog:, vitest@catalog:, exports, typescript, vitest, name (+6 more)

### Community 67 - "desktop/package.json"
Cohesion: 0.10
Nodes (21): description, devDependencies, electron@44.10.1, electron-builder@26.18.1, @types/node@catalog:, typescript@catalog:, @types/node, typescript (+13 more)

### Community 68 - "build"
Cohesion: 0.12
Nodes (17): build, appId, copyright, directories, extraResources, files, nsis, productName (+9 more)

### Community 69 - "notation/package.json"
Cohesion: 0.11
Nodes (21): dependencies, @impromptu/core@workspace:*, description, devDependencies, @impromptu/midi@workspace:*, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+13 more)

### Community 70 - "ExportarPantalla.kt"
Cohesion: 0.13
Nodes (14): AvanceExportacion(), Estado, Exportacion, ExportarPantalla(), Fallo, Formato, Cuadrado, Horizontal (+6 more)

### Community 71 - "mobile/package.json"
Cohesion: 0.14
Nodes (17): description, devDependencies, @impromptu/core@workspace:*, @impromptu/notation@workspace:*, opensheetmusicdisplay@2.2.1, @types/node@catalog:, typescript@catalog:, vite@catalog: (+9 more)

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

### Community 80 - "Comun.kt"
Cohesion: 0.09
Nodes (8): AjustesPantalla(), Avance(), Confirmar(), Encabezado(), Panel(), PedirTexto(), Campo(), CuentaPanel()

### Community 81 - "scene.test.ts"
Cohesion: 0.10
Nodes (32): BASE_LOOKAHEAD, forEachNoteIn(), FrameLayout, frameLayout(), indexNotes(), isSounding(), lowerBound(), noteRect() (+24 more)

### Community 82 - "main.cts"
Cohesion: 0.25
Nodes (8): createSplash(), createWindow(), ADR-0018, inside(), ISOLATION, menu(), send(), serve()

### Community 83 - "MainActivity.kt"
Cohesion: 0.10
Nodes (17): Ajustes, App(), Exportar, Grabar, Inicio, MainActivity, Microfono, Navegador (+9 more)

### Community 84 - "DECISIONES (ADRs)"
Cohesion: 0.10
Nodes (19): ADR-001 · Web primero, una sola base de código, ADR-002 · Todo se procesa en el equipo del usuario, ADR-004 · Exportación por render offline determinista, ADR-005 · PixiJS para el visualizador, ADR-006 · Identidad C3 · Consola ámbar, ADR-007 · Licencias no comerciales fuera del núcleo, ADR-008 · Tres productos: web, PC y celular instalable, sin conexión, ADR-010 · Estilo y brillo de las notas en `VisualProject.effects` (+11 more)

### Community 85 - "Instrumento"
Cohesion: 0.08
Nodes (19): BancoGrabado, Capa, Manifiesto, Muestras, Zona, Sintes, Timbre, Acero (+11 more)

### Community 86 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, types, verbatimModuleSyntax, extends, include, ../../tsconfig.base.json

### Community 87 - "Estado"
Cohesion: 0.24
Nodes (7): Bajando, Estado, Fallo, Instalacion, Lista, PreparandoIa, Quieta

### Community 88 - "Nota"
Cohesion: 0.17
Nodes (8): Nota, Estado, Manos, Tecnicas, Golpe, Rasgueo, ManosYRasgueoTest, TecnicasTest

### Community 89 - "Secuencia"
Cohesion: 0.13
Nodes (3): E, Motor, Secuencia

### Community 90 - "Guitarra3D"
Cohesion: 0.12
Nodes (9): Guitarra3D, trazarCinta(), centroTraste(), cuerdaZ(), posicionNota(), Rasgueo3D, desplazamientoBend(), nombreTecnica() (+1 more)

### Community 91 - "Transkun.kt"
Cohesion: 0.13
Nodes (6): Cancelada, Constantes, Decodificacion, Espectro, Evento, Transkun

### Community 92 - "compilerOptions"
Cohesion: 0.29
Nodes (6): compilerOptions, noEmit, outDir, rootDir, extends, ./tsconfig.json

### Community 93 - "piano.ts"
Cohesion: 0.22
Nodes (5): ADR-009 · Piano propio con Web Audio en lugar de `@tonejs/piano`, Piano, layerFor(), layerGain(), nearestSample()

### Community 94 - "transcribe/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 95 - "createNoteEvent"
Cohesion: 0.13
Nodes (28): aTake(), CHORDS, createDemoBateria(), createDemoGuitarra(), createDemoPiece(), MELODY, piece(), tomaDeGolpes() (+20 more)

### Community 97 - "Nota"
Cohesion: 0.23
Nodes (3): esNegra(), Opciones, Renderizador

### Community 98 - "notation/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 99 - "dev.mjs"
Cohesion: 0.12
Nodes (11): electron, require, desktopEnv, inherited, installer, r, require, androidEnv (+3 more)

### Community 100 - "Estudio.tsx"
Cohesion: 0.09
Nodes (41): abrirPantalla(), connectDesktopMenu(), DesktopBridge, isDesktop(), MenuAction, onMenuAction(), requestConvertAudio(), ADR-0018 (+33 more)

### Community 101 - "estilos-nota.ts"
Cohesion: 0.12
Nodes (18): aclarar(), Ctx, DELGADEZ, dibujar(), esEstiloNuevo(), EstiloNuevo, ESTILOS_NUEVOS, fract() (+10 more)

### Community 102 - "PiezaPantalla.kt"
Cohesion: 0.24
Nodes (8): formatoTiempo(), GrabarPantalla(), BarraTiempo(), ColorConNumeros(), Lienzo(), PanelDiseno(), PiezaPantalla(), Chip()

### Community 103 - "web/vite.config.ts"
Cohesion: 0.12
Nodes (8): brandDir, CARPETAS_SONIDO, isolation, sonidosDir, TIPOS, brand, outDir, [width = 1920, height = 1080, fps = 60]

### Community 105 - "AudioEngine"
Cohesion: 0.14
Nodes (4): AudioEngine, lowerBound(), avisarDescarga(), terminarDescarga()

### Community 106 - "EstiloNota"
Cohesion: 0.09
Nodes (17): Grupo, Convertidas, Grabadas, Midi, Todo, Videos, EstiloNota, Bloque (+9 more)

### Community 107 - "store.ts"
Cohesion: 0.08
Nodes (38): CalibrateDialog(), NAMES, noteName(), PitchField(), Step, STEPS, CameraState, chunks (+30 more)

### Community 108 - "Etapa"
Cohesion: 0.05
Nodes (44): Etapa, Armando, Descargando, Escuchando, Esperando, Leyendo, Preparando, Separando (+36 more)

### Community 110 - ".aMono"
Cohesion: 0.20
Nodes (3): Decodificar, Floats, Pcm

### Community 111 - "transkun/worker.ts"
Cohesion: 0.20
Nodes (19): continuousBernoulliMean(), finishEvents(), Interval, mergeSegment(), segmentNotes(), TkNote, viterbiBackward(), fft() (+11 more)

### Community 112 - "actualizar.cts"
Cohesion: 0.33
Nodes (7): actualizarAlAbrir(), Asset, bajar(), buscarActualizacion(), esMasNueva(), Release, ultimoRelease()

### Community 113 - "geometria.ts"
Cohesion: 0.15
Nodes (17): leerRecorridos(), puntoCuerda(), radioCuerda(), Recorridos, recorridos, trazoCuerda(), tuboCuerda(), ModeloListo (+9 more)

### Community 114 - "ExportarPantalla.kt"
Cohesion: 0.05
Nodes (8): HojaEnVivo(), object@L218, WebViewClient, WebViewClient, notasCayendo(), PresentacionPantalla(), Punto(), Iconos

### Community 115 - "Plantilla"
Cohesion: 0.05
Nodes (27): Actualizador, esMasNueva(), Version, ActualizadorTest, Transport, 2026-11-16 · Fase 1 · Visualizador desde un MIDI, 2026-11-16 · Planeación, 2026-11-17 · Fase 3 · Cámara, plantillas, exportar y publicar (v0.1) (+19 more)

### Community 116 - "Landing.tsx"
Cohesion: 0.06
Nodes (40): MAMUT_HERD, MamutHerdSello(), PROPORCION, cargarNube(), CuentaPanel(), Cuenta, useCuenta, useReveal() (+32 more)

### Community 117 - "colores.ts"
Cohesion: 0.14
Nodes (20): ColorField(), PARTES, Props, Lo que dijo Jacobo al probar la app nativa (2026-11-18), aHex(), AjustesColor, ARCOIRIS_12, colorSegunModo() (+12 more)

### Community 118 - "separar/worker.ts"
Cohesion: 0.17
Nodes (22): PARTE_DE, SepararEtapa, BINS, cuadrosDe(), espectroCuadro(), F, Fft, HOP (+14 more)

### Community 119 - "core/src/index.ts"
Cohesion: 0.09
Nodes (21): HIHAT_ABIERTO, PiezaBateria, piezaDeNota(), PIEZAS_BATERIA, POR_NOTA, countOutOfRange(), KEYBOARD_PRESETS, KeyboardRange (+13 more)

### Community 120 - "Components.kt"
Cohesion: 0.08
Nodes (14): ColaConversiones(), FilaEsperando(), FilaTrabajando(), relojDeCuadros(), Cabeza(), PaquetesPantalla(), Etiqueta(), Interruptor() (+6 more)

### Community 121 - "trabajos.ts"
Cohesion: 0.24
Nodes (10): Burbuja(), PantallaCarga(), Descarga, quitarTrabajo(), saltarCarga(), Trabajo, useDescargas, useTrabajos (+2 more)

### Community 122 - "Take"
Cohesion: 0.20
Nodes (6): HeroVisualizer(), Vista, VISTAS, Take, getTheme(), DEFAULT_SETTINGS

### Community 123 - "InicioPantalla.kt"
Cohesion: 0.09
Nodes (12): VideoGuardado, Videos, BotonIcono(), Accion(), AvisoActualizacion(), EstadoTeclado(), FilaPieza(), FilaVideo() (+4 more)

### Community 124 - "Celular.tsx"
Cohesion: 0.07
Nodes (56): conMediosLocales(), entrarConCodigo(), fechaDe(), fila(), guardarSincronizadas(), iniciarCuenta(), leerSincronizadas(), marcarBorrada() (+48 more)

### Community 125 - "fingering.ts"
Cohesion: 0.06
Nodes (50): autoAssign(), hasNoHands(), mapNotes(), NoteMap, refinger(), removeNotes(), resizeNotes(), setFinger() (+42 more)

### Community 126 - "Conversiones"
Cohesion: 0.14
Nodes (4): AvanceSuave, Conversiones, Terminada, TrabajoConversion

### Community 127 - "demos-midi.mjs"
Cohesion: 0.09
Nodes (20): acordes, bajo, casaAcordes, casaBajo, casaBateria, casaGuitarra, casaPlan, casaRaiz (+12 more)

### Community 128 - "main.ts"
Cohesion: 0.12
Nodes (11): cuadro(), paraVideo(), aRedondas(), CursorOsmd, FinesDeRenglon, leerRecorrido(), LineaDeLectura, posicionEn() (+3 more)

### Community 129 - "audio/src/index.ts"
Cohesion: 0.14
Nodes (20): note(), ActiveVoice, LiveVoiceHandle, LoadProgress, MAX_VOICES, PANEL_SUSTAIN_MAX, PianoOptions, takeVoices() (+12 more)

### Community 130 - "audio/src/index.ts"
Cohesion: 0.15
Nodes (9): archivosDe(), Banco, bancoDe(), CapaBateria, golpeBateria(), zonas, ZonaCuerda, zonaCuerda() (+1 more)

### Community 131 - "hornear.py"
Cohesion: 0.11
Nodes (5): ajustar(), leer(), matriz(), recorrer(), grupos()

### Community 133 - "piano.mjs"
Cohesion: 0.18
Nodes (8): CAPAS, cola, convertir(), ejecutar, NOMBRES, paralelos, TECLAS, trabajos

### Community 134 - "trasteX"
Cohesion: 0.27
Nodes (7): formaClavijero(), formaCuerpo(), ponerMarcas(), visibleHastaArriba(), anchoEn(), trasteX(), ponerNeon()

### Community 135 - "sintes.ts"
Cohesion: 0.19
Nodes (11): Manifiesto, Activa, cuerda(), golpe(), MUESTRAS_BATERIA, pasoAlto(), pasoBajo(), ruido() (+3 more)

### Community 139 - "web/vite.config.ts"
Cohesion: 0.12
Nodes (17): devDependencies, @types/node@catalog:, @types/react@catalog:, @types/react-dom@catalog:, typescript@catalog:, vite@catalog:, vite-plugin-pwa@catalog:, @vitejs/plugin-react@catalog: (+9 more)

### Community 140 - "Nube"
Cohesion: 0.13
Nodes (8): Local, Nube, Plan, planear(), Remota, resumir(), TakeJson, NubeTest

### Community 148 - "Lo que queda (resumen al 2026-11-17)"
Cohesion: 0.22
Nodes (8): App de Android NATIVA (decidido por Jacobo, 2026-11-17; construida el 2026-11-18, ADR-019, sin verificar en un celular), Decisiones de Jacobo abiertas, Lo que queda (resumen al 2026-11-17), Para que pruebe Jacobo, Para subir a Hugging Face (P15 y P21), Pedidos de Jacobo después de probar las apps (2026-11-17), PENDIENTES — decisiones e insumos de Jacobo, Por construir

### Community 149 - "volumen.ts"
Cohesion: 0.38
Nodes (4): GANANCIA_MAXIMA, normalizar(), OBJETIVO, pico()

### Community 152 - "transcribeStore.ts"
Cohesion: 0.12
Nodes (17): avances, Conversion, mb(), Model, nextAudioName(), NOMBRE_INSTRUMENTO, pendientes, PIANO_MODEL_URL (+9 more)

### Community 155 - "web/package.json"
Cohesion: 0.20
Nodes (9): @impromptu/audio@workspace:*, opensheetmusicdisplay@2.2.1, description, @impromptu/audio, opensheetmusicdisplay, name, private, type (+1 more)

### Community 156 - "Error: Impromptu se cierra en la cola de conversiones (índice -1)"
Cohesion: 0.40
Nodes (4): Arreglo sugerido, Causa (probable), El error, Error: Impromptu se cierra en la cola de conversiones (índice -1)

### Community 160 - "alinear.ts"
Cohesion: 0.31
Nodes (6): Alineacion, alinear(), cruz(), ejesPrincipales(), por(), Vec3

### Community 161 - "DetectorBateria"
Cohesion: 0.42
Nodes (3): Bandas, DetectorBateria, Golpe

### Community 163 - "escena.ts"
Cohesion: 0.12
Nodes (15): AjusteCamara, BLANCO, CamaraGuitarra, NotaCuerda, NotaVisible, OpcionesGuitarra3D, pintarPorForma(), estudio() (+7 more)

### Community 165 - "Teclado.kt"
Cohesion: 0.14
Nodes (5): Control, EventoMidi, Off, On, Teclado

### Community 170 - "rasgueos3d.ts"
Cohesion: 0.36
Nodes (5): destacado(), golpeActual(), marcarRepetidos(), Am, C

### Community 171 - "notation/src/index.ts"
Cohesion: 0.09
Nodes (39): Seleccion, partitura(), correlation(), estimateKey(), FLAT_ALTER, FLAT_NAMES, Key, MAJOR (+31 more)

### Community 172 - "Sampler"
Cohesion: 0.14
Nodes (6): Salamander, Sampler, Voz, Avance, Ia, Sonido

### Community 174 - "muestras.mjs"
Cohesion: 0.26
Nodes (11): BATERIA, bateria(), CAPAS_BATERIA, convertir(), cuerdas(), DESTINO, leerSfz(), nombreNota() (+3 more)

### Community 175 - ".asignar"
Cohesion: 0.21
Nodes (6): Bateria, Forma, Guitarra, Pieza, Posicion, InstrumentosTest

### Community 177 - "Estado"
Cohesion: 0.50
Nodes (4): Estado, Codigo, Dentro, Fuera

### Community 178 - "MicrofonoPantalla.kt"
Cohesion: 0.07
Nodes (8): importarMidi(), BotonGrabar(), Consejos(), EstadoGrabacion(), GrabadoraMic, MicrofonoPantalla(), Onda(), rememberPedirNotificaciones()

### Community 179 - "Impromptu"
Cohesion: 0.06
Nodes (4): Banco, Impromptu, Paquetes, ServicioTrabajos

### Community 181 - "Pieza"
Cohesion: 0.11
Nodes (10): Origen, Audio, Microfono, Midi, Teclado, Pieza, Borrada, Cambio (+2 more)

### Community 183 - ".construirProvisional"
Cohesion: 0.15
Nodes (4): espacio(), PasoEscena, Ritmo, tocar()

### Community 184 - "Separador.kt"
Cohesion: 0.13
Nodes (4): Fft, Separador, SeparadorTest, 2026-11-19 (tarde) · Todo al celular, video en segundo plano, separar instrumentos y compilados

### Community 188 - "PiezasViejasTest.kt"
Cohesion: 0.40
Nodes (3): leerPiezas(), PiezasViejasTest, 2026-12-20 · Compilar 0.2.0 y comprobar que no se pierdan las grabaciones del celular

### Community 195 - "Exportador.kt"
Cohesion: 0.09
Nodes (4): Limitador, Exportador, Paquete, SuperficieGl

### Community 197 - "liveMic.ts"
Cohesion: 0.36
Nodes (3): LiveListener, resample(), MODEL_RATE

### Community 198 - "AvanceSuave"
Cohesion: 0.29
Nodes (4): AvanceSuave, fraseDeEspera(), FRASES, textoRestante()

### Community 200 - "bateria.ts"
Cohesion: 0.39
Nodes (7): Bandas, bandas(), caida(), detectarBateria(), fft(), Golpe, golpesEnBanda()

### Community 201 - "mobile/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 203 - "plan.ts"
Cohesion: 0.38
Nodes (5): comparar(), Local, Plan, planear(), Remota

### Community 204 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, apk, apk:firmado, partitura, pruebas, typecheck

### Community 206 - "main.ts"
Cohesion: 0.08
Nodes (26): aplicar(), baseMs, compasActual, dibujar(), elegir(), enVivo(), futuro, guardar() (+18 more)

### Community 208 - "cadenaMaestra"
Cohesion: 0.33
Nodes (5): cadenaMaestra(), curvaTope(), RANGO_TOPE, redondearPico(), VOLUMEN_EXTRA

## Knowledge Gaps
- **83 isolated node(s):** `Ia`, `On`, `Quieta`, `Partitura`, `Presentacion` (+78 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1240 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **55 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Lo que dijo Jacobo al probar la app nativa (2026-11-18)` connect `colores.ts` to `main.ts`, `EstiloNota`, `Nube`, `Lo que queda (resumen al 2026-11-17)`, `Separador.kt`, `Nota`, `PiezasViejasTest.kt`, `NoteEvent`?**
  _High betweenness centrality (0.288) - this node is a cross-community bridge._
- **What connects `Ia`, `On`, `Quieta` to the rest of the system?**
  _83 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ui/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08350951374207188 - nodes in this community are weakly interconnected._
- **Why does `NubeTest` connect `Nube` to `Plantilla`, `colores.ts`, `Pieza`, `Nota`, `Teclado.kt`?**
  _High betweenness centrality (0.250) - this node is a cross-community bridge._
- **Should `audio.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07641196013289037 - nodes in this community are weakly interconnected._
- **Why does `Pieza` connect `Pieza` to `Exportador.kt`, `ExportarPantalla.kt`, `EstiloNota`, `Nube`, `ExportarPantalla.kt`, `Nota`, `Secuencia`, `InicioPantalla.kt`, `PiezasViejasTest.kt`, `Teclado.kt`?**
  _High betweenness centrality (0.151) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._