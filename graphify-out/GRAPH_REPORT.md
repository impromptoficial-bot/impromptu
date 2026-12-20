# Graph Report - impromptu  (2026-12-20)

## Corpus Check
- 354 files · ~228,598 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 246 file(s) not represented in the graph (top: .flac 175, .css 38, .xml 8)

## Summary
- 3436 nodes · 8282 edges · 201 communities (139 shown, 62 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 172 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c697c424`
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
- midi/src/index.ts
- NoteEvent
- .transcribeComoPython
- render/src/index.ts
- core/package.json
- desktop/package.json
- Muestras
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
- visualizer.ts
- notation/src/index.ts
- main.cts
- MainActivity.kt
- Transkun.kt
- ExportarPantalla.kt
- compilerOptions
- Estado
- studio/live.ts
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
- ColaPanel.kt
- web/vite.config.ts
- Instrument
- AudioEngine
- LivePlayer
- GrabarPantalla.kt
- Transport
- Nota
- PartituraPantalla.kt
- export/package.json
- InicioPantalla.kt
- fingering.ts
- Pieza
- Plantilla
- Landing.tsx
- colores.ts
- Sintes
- Videos.kt
- video.ts
- transkun/worker.ts
- Sampler
- Icono
- nube.ts
- ExportDialog
- Conversiones
- demos-midi.mjs
- ref_node_fs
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
- NubeTest.kt
- BasicPitch
- liveMic.ts
- Guitarra3D
- .marcar
- web/package.json
- Error: Impromptu se cierra en la cola de conversiones (índice -1)
- AvanceSuave
- .normalizar
- Paquetes.kt
- C3
- DetectorBateria
- escena.ts
- scripts
- geometria.ts
- Decodificar.kt
- transkun/transcribe.ts
- MicrofonoPantalla.kt
- alinear.ts
- .setTake
- bateria.ts
- Impromptu
- muestras.mjs
- .asignar
- SeparadorTest
- scene.test.ts
- plan.ts
- ServicioTrabajos.kt
- GrupoTest
- Sintes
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
- `2026-11-17 · Fase 5 · Audio a notas` --references--> `transcribe()`  [INFERRED]
  docs/BITACORA.md → packages/transcribe/src/transcribe.ts
- `Lo que dijo Jacobo al probar la app nativa (2026-11-18)` --references--> `GrupoTest`  [INFERRED]
  docs/PENDIENTES.md → apps/mobile/app/src/test/java/com/mamutherd/impromptu/GrupoTest.kt

## Import Cycles
- None detected.

## Communities (201 total, 62 thin omitted)

### Community 0 - "ui/src/index.ts"
Cohesion: 0.11
Nodes (14): ButtonProps, IconButtonProps, ChipOption, ChipsProps, DeviceIndicatorProps, LcdProps, LogoProps, focusItem() (+6 more)

### Community 1 - "separar/worker.ts"
Cohesion: 0.22
Nodes (18): BINS, cuadrosDe(), espectroCuadro(), F, Fft, HOP, mascara(), N_FFT (+10 more)

### Community 2 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, @impromptu/media@workspace:*, @impromptu/midi@workspace:*, @impromptu/render@workspace:*, lucide-react@catalog:, react@catalog:, react-router@catalog:, @supabase/supabase-js@2.120.1 (+6 more)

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

### Community 14 - "core/src/index.ts"
Cohesion: 0.13
Nodes (15): countOutOfRange(), KEYBOARD_PRESETS, KeyboardSize, keyCount(), exportMidi(), noteEvents(), PEDAL_CC, pedalEvents() (+7 more)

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
Cohesion: 0.11
Nodes (29): NotesOptions, RawNote, PARTE_DE, SepararEtapa, separarInstrumento(), SepararMessage, SepararRequest, DEFAULT_PARAMS (+21 more)

### Community 19 - "Visualizer"
Cohesion: 0.10
Nodes (11): Rasgueo, noteRect(), VisualSettings, hexToNumber(), azar(), hashId(), lighten(), luminance() (+3 more)

### Community 20 - "Celular.tsx"
Cohesion: 0.10
Nodes (40): lockOrientation(), Ajustes(), Celular(), Girar(), Grabando(), Inicio(), Miniatura(), Mode (+32 more)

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
Cohesion: 0.16
Nodes (3): liveNow(), LiveSession, Clicker

### Community 54 - "Estudio.tsx"
Cohesion: 0.10
Nodes (37): onMenuAction(), COLORES, Componentes(), Formato, FORMATOS, Muestra(), Pestana, PESTANAS (+29 more)

### Community 55 - "export/src/export.ts"
Cohesion: 0.21
Nodes (27): chooseFormat(), DecodedFrame, ExportError, ExportFailure, ExportOptions, ExportProgress, ExportResult, exportVideo() (+19 more)

### Community 56 - "align.ts"
Cohesion: 0.06
Nodes (41): Etapa, Armando, Descargando, Escuchando, Esperando, Leyendo, Preparando, Separando (+33 more)

### Community 57 - "SettingsPanel.tsx"
Cohesion: 0.08
Nodes (22): AFINACIONES_UI, BACKGROUNDS, BRILLO_DE, CALIDADES, CAMARAS_3D, ESTILOS_TECLADO, HAND_SIZES, KEYBOARDS (+14 more)

### Community 60 - "transcribe/package.json"
Cohesion: 0.08
Nodes (32): dependencies, @impromptu/core@workspace:*, onnxruntime-web@1.31.1, @spotify/basic-pitch@1.0.1, @tensorflow/tfjs@3.21.0, description, devDependencies, @impromptu/audio@workspace:* (+24 more)

### Community 62 - "midi/src/index.ts"
Cohesion: 0.13
Nodes (18): 2026-11-16 · Fase 2 · Teclado en vivo, pedales y modo en vivo, IdFactory, ImportOptions, applyCurve(), LiveEvent, normalizeMessage(), DeviceProfile, GENERIC_PROFILE (+10 more)

### Community 63 - "NoteEvent"
Cohesion: 0.07
Nodes (41): PiezaWeb, 2026-11-16 · Fase 0 · Cimientos, ADR-003 · Modelo de datos con mano, dedo, pedal e instrumento desde el inicio, KEYBOARD_61, NoteInput, sortNotes(), takeEnd(), ADR-0003 (+33 more)

### Community 65 - "render/src/index.ts"
Cohesion: 0.12
Nodes (23): ADR-0006, calibratedKeyboard(), calibratedKeyLine(), coverRect(), VideoRect, ModoColor, MODOS_COLOR, COLOR_PIEZA (+15 more)

### Community 66 - "core/package.json"
Cohesion: 0.15
Nodes (14): description, devDependencies, typescript@catalog:, vitest@catalog:, exports, typescript, vitest, name (+6 more)

### Community 67 - "desktop/package.json"
Cohesion: 0.05
Nodes (38): build, appId, copyright, directories, extraResources, files, nsis, productName (+30 more)

### Community 68 - "Muestras"
Cohesion: 0.31
Nodes (5): BancoGrabado, Capa, Manifiesto, Muestras, Zona

### Community 69 - "notation/package.json"
Cohesion: 0.11
Nodes (21): dependencies, @impromptu/core@workspace:*, description, devDependencies, @impromptu/midi@workspace:*, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+13 more)

### Community 70 - "EstiloNota"
Cohesion: 0.20
Nodes (10): EstiloNota, Bloque, Chispa, Claro, Diamante, Gema, Luz, Oro (+2 more)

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
Cohesion: 0.12
Nodes (20): Beat, SIMBOLO_TECNICA, KIT_REAL, rasgueos(), nota(), pulsos, COLOR_BAQUETA, installLabelFont() (+12 more)

### Community 81 - "notation/src/index.ts"
Cohesion: 0.07
Nodes (54): ADR-011 · Líneas de compás y pulso en el visualizador, beatGrid(), Seleccion, partitura(), correlation(), estimateKey(), FLAT_ALTER, FLAT_NAMES (+46 more)

### Community 82 - "main.cts"
Cohesion: 0.29
Nodes (8): createSplash(), createWindow(), ADR-0018, inside(), ISOLATION, menu(), send(), serve()

### Community 83 - "MainActivity.kt"
Cohesion: 0.06
Nodes (14): Ajustes, App(), Exportar, Grabar, importarMidi(), Inicio, MainActivity, Microfono (+6 more)

### Community 85 - "ExportarPantalla.kt"
Cohesion: 0.08
Nodes (4): notasCayendo(), PresentacionPantalla(), Punto(), Iconos

### Community 86 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, types, verbatimModuleSyntax, extends, include, ../../tsconfig.base.json

### Community 87 - "Estado"
Cohesion: 0.24
Nodes (7): Bajando, Estado, Fallo, Instalacion, Lista, PreparandoIa, Quieta

### Community 88 - "studio/live.ts"
Cohesion: 0.09
Nodes (28): BackgroundChoice, BACKGROUNDS, TO_BACKGROUND, AudioStatus, engine, NOMBRE_BANCO, PIANO_ESTUDIO_URL, live (+20 more)

### Community 89 - "Secuencia"
Cohesion: 0.13
Nodes (3): E, Motor, Secuencia

### Community 90 - "DECISIONES (ADRs)"
Cohesion: 0.10
Nodes (19): ADR-001 · Web primero, una sola base de código, ADR-002 · Todo se procesa en el equipo del usuario, ADR-004 · Exportación por render offline determinista, ADR-005 · PixiJS para el visualizador, ADR-006 · Identidad C3 · Consola ámbar, ADR-007 · Licencias no comerciales fuera del núcleo, ADR-008 · Tres productos: web, PC y celular instalable, sin conexión, ADR-009 · Piano propio con Web Audio en lugar de `@tonejs/piano` (+11 more)

### Community 91 - "Transkun.kt"
Cohesion: 0.13
Nodes (6): Cancelada, Constantes, Decodificacion, Espectro, Evento, Transkun

### Community 92 - "compilerOptions"
Cohesion: 0.29
Nodes (6): compilerOptions, noEmit, outDir, rootDir, extends, ./tsconfig.json

### Community 93 - "Piano"
Cohesion: 0.11
Nodes (23): AudioState, note(), ActiveVoice, LoadProgress, MAX_VOICES, PANEL_SUSTAIN_MAX, Piano, PianoOptions (+15 more)

### Community 94 - "transcribe/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 95 - "createNoteEvent"
Cohesion: 0.11
Nodes (35): aTake(), CHORDS, createDemoBateria(), createDemoGuitarra(), createDemoPiece(), MELODY, Vista, VISTAS (+27 more)

### Community 97 - "Nota"
Cohesion: 0.25
Nodes (3): esNegra(), Opciones, Renderizador

### Community 98 - "notation/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 99 - "dev.mjs"
Cohesion: 0.18
Nodes (7): electron, require, desktopEnv, inherited, installer, r, require

### Community 100 - "import.ts"
Cohesion: 0.12
Nodes (17): sortPedals(), importMidi(), instrumentoDePista(), MAJOR_KEYS, meterAndKey(), MINOR_KEYS, readTrack(), sameNotes() (+9 more)

### Community 101 - "estilos-nota.ts"
Cohesion: 0.12
Nodes (19): aclarar(), Ctx, DELGADEZ, dibujar(), esEstiloNuevo(), EstiloNuevo, ESTILOS_NUEVOS, fract() (+11 more)

### Community 102 - "ColaPanel.kt"
Cohesion: 0.11
Nodes (24): AjustesPantalla(), ColaConversiones(), FilaEsperando(), FilaTrabajando(), relojDeCuadros(), Avance(), BotonIcono(), Confirmar() (+16 more)

### Community 103 - "web/vite.config.ts"
Cohesion: 0.14
Nodes (6): brandDir, CARPETAS_SONIDO, isolation, sonidosDir, TIPOS, brand

### Community 104 - "Instrument"
Cohesion: 0.06
Nodes (41): StudioState, HIHAT_ABIERTO, PiezaBateria, piezaDeNota(), PIEZAS_BATERIA, POR_NOTA, Afinacion, AFINACIONES (+33 more)

### Community 105 - "AudioEngine"
Cohesion: 0.13
Nodes (6): AudioEngine, lowerBound(), avisarDescarga(), terminarDescarga(), takeVoices(), Voice

### Community 106 - "LivePlayer"
Cohesion: 0.17
Nodes (3): LivePlayer, Strikeable, LiveVoiceHandle

### Community 107 - "GrabarPantalla.kt"
Cohesion: 0.13
Nodes (9): GrabarPantalla(), HojaEnVivo(), object@L218, WebViewClient, Chip(), Interruptor(), Lcd(), Logo() (+1 more)

### Community 109 - "Nota"
Cohesion: 0.25
Nodes (6): Nota, Estado, Manos, Golpe, Rasgueo, ManosYRasgueoTest

### Community 110 - "PartituraPantalla.kt"
Cohesion: 0.13
Nodes (5): BarraVideo(), compartirArchivo(), compartirTexto(), PartituraPantalla(), WebViewClient

### Community 111 - "export/package.json"
Cohesion: 0.11
Nodes (22): dependencies, @impromptu/audio@workspace:*, @impromptu/core@workspace:*, @impromptu/render@workspace:*, mediabunny@catalog:, description, devDependencies, typescript@catalog: (+14 more)

### Community 112 - "InicioPantalla.kt"
Cohesion: 0.13
Nodes (8): Accion(), EstadoTeclado(), FilaPieza(), FilaVideo(), InicioPantalla(), MiniAccion(), nombreDe(), SelectorInstrumento()

### Community 113 - "fingering.ts"
Cohesion: 0.06
Nodes (45): autoAssign(), hasNoHands(), mapNotes(), NoteMap, refinger(), removeNotes(), resizeNotes(), setFinger() (+37 more)

### Community 114 - "Pieza"
Cohesion: 0.11
Nodes (10): Origen, Audio, Microfono, Midi, Teclado, Pieza, Borrada, Cambio (+2 more)

### Community 115 - "Plantilla"
Cohesion: 0.12
Nodes (15): 2026-11-16 · Fase 1 · Visualizador desde un MIDI, 2026-11-16 · Planeación, 2026-11-17 · Fase 4 · Manos y dedos, 2026-11-17 · Fase 5 · Audio a notas, 2026-11-17 · Fase 5 (continuación) · Piano con pedal, micrófono en vivo y Mamut Herd, 2026-11-17 · Fase 6 · Partitura, 2026-11-17 · Fase 8 · Apps de PC y Android, 2026-11-18 · Fase 8 · App de Android nativa (Kotlin + Compose) (+7 more)

### Community 116 - "Landing.tsx"
Cohesion: 0.06
Nodes (41): MAMUT_HERD, MamutHerdSello(), PROPORCION, abrirPantalla(), connectDesktopMenu(), DesktopBridge, isDesktop(), MenuAction (+33 more)

### Community 117 - "colores.ts"
Cohesion: 0.14
Nodes (19): ColorField(), PARTES, Props, Lo que dijo Jacobo al probar la app nativa (2026-11-18), aHex(), AjustesColor, ARCOIRIS_12, colorSegunModo() (+11 more)

### Community 118 - "Sintes"
Cohesion: 0.14
Nodes (12): Sintes, Timbre, Acero, Bajo, Electrica, Nylon, Voz, Instrumento (+4 more)

### Community 119 - "Videos.kt"
Cohesion: 0.17
Nodes (8): Grupo, Convertidas, Grabadas, Midi, Todo, Videos, VideoGuardado, Videos

### Community 120 - "video.ts"
Cohesion: 0.07
Nodes (49): AudioSection(), fmt(), openOwnAudio(), QUALITY_TEXT, CalibrateDialog(), NAMES, noteName(), PitchField() (+41 more)

### Community 121 - "transkun/worker.ts"
Cohesion: 0.20
Nodes (19): continuousBernoulliMean(), finishEvents(), Interval, mergeSegment(), segmentNotes(), TkNote, viterbiBackward(), fft() (+11 more)

### Community 122 - "Sampler"
Cohesion: 0.24
Nodes (3): Salamander, Sampler, Voz

### Community 124 - "nube.ts"
Cohesion: 0.09
Nodes (46): cargarNube(), CuentaPanel(), Cuenta, useCuenta, conMediosLocales(), entrarConCodigo(), fechaDe(), fila() (+38 more)

### Community 125 - "ExportDialog"
Cohesion: 0.10
Nodes (29): download(), Meter, METERS, ScoreTab(), SOURCE_TEXT, VISTAS_TAB, Burbuja(), ASPECTS (+21 more)

### Community 126 - "Conversiones"
Cohesion: 0.14
Nodes (4): AvanceSuave, Conversiones, Terminada, TrabajoConversion

### Community 127 - "demos-midi.mjs"
Cohesion: 0.17
Nodes (12): acordes, bajo, funk, guitarra, guitarraMelodia, melodia, midi(), piezas (+4 more)

### Community 128 - "ref_node_fs"
Cohesion: 0.19
Nodes (6): androidEnv, r, r, { version }, outDir, [width = 1920, height = 1080, fps = 60]

### Community 130 - "audio/src/index.ts"
Cohesion: 0.17
Nodes (19): archivosDe(), Banco, bancoDe(), CapaBateria, golpeBateria(), Manifiesto, zonas, ZonaCuerda (+11 more)

### Community 131 - "main.ts"
Cohesion: 0.09
Nodes (25): aplicar(), baseMs, compasActual, cuadro(), dibujar(), elegir(), enVivo(), futuro (+17 more)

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
Cohesion: 0.13
Nodes (15): avances, Conversion, mb(), Model, nextAudioName(), NOMBRE_INSTRUMENTO, pendientes, PIANO_MODEL_URL (+7 more)

### Community 139 - "web/vite.config.ts"
Cohesion: 0.12
Nodes (17): devDependencies, @types/node@catalog:, @types/react@catalog:, @types/react-dom@catalog:, typescript@catalog:, vite@catalog:, vite-plugin-pwa@catalog:, @vitejs/plugin-react@catalog: (+9 more)

### Community 140 - "NubeTest.kt"
Cohesion: 0.17
Nodes (7): Local, Plan, planear(), Remota, resumir(), TakeJson, NubeTest

### Community 155 - "web/package.json"
Cohesion: 0.20
Nodes (9): @impromptu/audio@workspace:*, opensheetmusicdisplay@2.2.1, description, @impromptu/audio, opensheetmusicdisplay, name, private, type (+1 more)

### Community 156 - "Error: Impromptu se cierra en la cola de conversiones (índice -1)"
Cohesion: 0.40
Nodes (4): Arreglo sugerido, Causa (probable), El error, Error: Impromptu se cierra en la cola de conversiones (índice -1)

### Community 157 - "AvanceSuave"
Cohesion: 0.29
Nodes (4): AvanceSuave, fraseDeEspera(), FRASES, textoRestante()

### Community 159 - "Paquetes.kt"
Cohesion: 0.12
Nodes (5): Avance, Ia, Modelo, Paquetes, Sonido

### Community 161 - "DetectorBateria"
Cohesion: 0.20
Nodes (5): Bandas, DetectorBateria, Golpe, MuestrasTest, 2026-11-19 · Pedido 25: sonidos grabados de guitarra, bajo y batería

### Community 163 - "escena.ts"
Cohesion: 0.24
Nodes (11): CamaraGuitarra, NotaCuerda, NotaVisible, OpcionesGuitarra3D, pintarPorForma(), visibleHastaArriba(), Anchos, MODELO_MANO (+3 more)

### Community 164 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, brand:icons, build, dev, e2e, format, intro:mp4, lint (+2 more)

### Community 165 - "geometria.ts"
Cohesion: 0.29
Nodes (11): ANCHO_CEJUELA, ANCHO_FINAL, anchoEn(), ANCHOS_REALES, centroTraste(), cuerdaZ(), ESCALA, MARCAS (+3 more)

### Community 166 - "Decodificar.kt"
Cohesion: 0.20
Nodes (3): Decodificar, Floats, Pcm

### Community 167 - "transkun/transcribe.ts"
Cohesion: 0.29
Nodes (7): PEDAL_OF, toRate(), transcribeTranskun(), TRANSKUN_RATE, TranskunStage, TranskunMessage, TranskunRequest

### Community 168 - "MicrofonoPantalla.kt"
Cohesion: 0.07
Nodes (8): Campo(), BotonGrabar(), Consejos(), EstadoGrabacion(), GrabadoraMic, MicrofonoPantalla(), Onda(), rememberPedirNotificaciones()

### Community 169 - "alinear.ts"
Cohesion: 0.31
Nodes (6): Alineacion, alinear(), cruz(), ejesPrincipales(), por(), Vec3

### Community 170 - ".setTake"
Cohesion: 0.22
Nodes (3): HeroVisualizer(), indexNotes(), getTheme()

### Community 171 - "bateria.ts"
Cohesion: 0.39
Nodes (7): Bandas, bandas(), caida(), detectarBateria(), fft(), Golpe, golpesEnBanda()

### Community 172 - "Impromptu"
Cohesion: 0.14
Nodes (8): Banco, formatoTiempo(), Impromptu, BarraTiempo(), ColorConNumeros(), Lienzo(), PanelDiseno(), PiezaPantalla()

### Community 174 - "muestras.mjs"
Cohesion: 0.26
Nodes (11): BATERIA, bateria(), CAPAS_BATERIA, convertir(), cuerdas(), DESTINO, leerSfz(), nombreNota() (+3 more)

### Community 175 - ".asignar"
Cohesion: 0.22
Nodes (6): Bateria, Forma, Guitarra, Pieza, Posicion, InstrumentosTest

### Community 177 - "scene.test.ts"
Cohesion: 0.11
Nodes (22): 2026-11-17 · Fase 7 · Tutoriales y práctica, VisualProject, BLACK_LENGTH, BASE_LOOKAHEAD, Direction, forEachNoteIn(), FrameLayout, frameLayout() (+14 more)

### Community 178 - "plan.ts"
Cohesion: 0.38
Nodes (5): comparar(), Local, Plan, planear(), Remota

### Community 179 - "ServicioTrabajos.kt"
Cohesion: 0.06
Nodes (9): Estado, Exportacion, Fallo, Lista, Quieta, Trabajando, object@L150, ServicioTrabajos (+1 more)

### Community 182 - "Sintes"
Cohesion: 0.17
Nodes (3): cadenaMaestra(), VOLUMEN_EXTRA, Sintes

### Community 188 - "Lo que queda (resumen al 2026-11-17)"
Cohesion: 0.22
Nodes (8): App de Android NATIVA (decidido por Jacobo, 2026-11-17; construida el 2026-11-18, ADR-019, sin verificar en un celular), Decisiones de Jacobo abiertas, Lo que queda (resumen al 2026-11-17), Para que pruebe Jacobo, Para subir a Hugging Face (P15 y P21), Pedidos de Jacobo después de probar las apps (2026-11-17), PENDIENTES — decisiones e insumos de Jacobo, Por construir

### Community 195 - "Exportador.kt"
Cohesion: 0.09
Nodes (4): Limitador, Exportador, Paquete, SuperficieGl

## Knowledge Gaps
- **83 isolated node(s):** `ADR-0018`, `./tsconfig.json`, `../../tsconfig.base.json`, `Presentacion`, `Partitura` (+78 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1137 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **62 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Lo que dijo Jacobo al probar la app nativa (2026-11-18)` connect `colores.ts` to `PiezasViejasTest.kt`, `main.ts`, `NubeTest.kt`, `SeparadorTest`, `GrupoTest`, `.marcar`, `Lo que queda (resumen al 2026-11-17)`, `NoteEvent`?**
  _High betweenness centrality (0.288) - this node is a cross-community bridge._
- **What connects `ADR-0018`, `./tsconfig.json`, `../../tsconfig.base.json` to the rest of the system?**
  _83 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ui/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10984848484848485 - nodes in this community are weakly interconnected._
- **Why does `NubeTest` connect `NubeTest.kt` to `Nota`, `Pieza`, `Plantilla`, `colores.ts`, `Teclado.kt`?**
  _High betweenness centrality (0.238) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `Pieza` connect `Pieza` to `PiezasViejasTest.kt`, `Exportador.kt`, `ColaPanel.kt`, `Nube`, `GrabarPantalla.kt`, `NubeTest.kt`, `Nota`, `InicioPantalla.kt`, `ServicioTrabajos.kt`, `Transkun.kt`, `ExportarPantalla.kt`, `GrupoTest`, `Videos.kt`, `Secuencia`, `Teclado.kt`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09425287356321839 - nodes in this community are weakly interconnected._