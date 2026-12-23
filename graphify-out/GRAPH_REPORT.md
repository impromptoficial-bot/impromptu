# Graph Report - impromptu  (2026-12-21)

## Corpus Check
- 369 files · ~240,430 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 249 file(s) not represented in the graph (top: .flac 175, .css 38, .xml 8)

## Summary
- 3558 nodes · 8470 edges · 198 communities (142 shown, 56 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 174 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- ui/src/index.ts
- ownAudio.ts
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
- transcribeStore.ts
- Visualizer
- studio/live.ts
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
- musicxml.ts
- transkun/worker.ts
- export/src/export.ts
- LivePlayer
- SettingsPanel.tsx
- separar/worker.ts
- transcribe/README.md
- NoteEvent
- Impromptu
- core/src/index.ts
- keyboard-layout.ts
- core/package.json
- desktop/package.json
- build
- notation/package.json
- LiveSession
- mobile/package.json
- CLAUDE.md — Impromptu (léelo SIEMPRE al empezar)
- DESIGN — Identidad de Impromptu
- LICENCIAS — qué se puede usar
- impromptu
- scripts
- EstiloNota.kt
- Flujos principales
- Components.kt
- visualizer.ts
- main.cts
- MainActivity.kt
- DECISIONES (ADRs)
- Sintes
- compilerOptions
- Estado
- .marcar
- Secuencia
- Guitarra3D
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
- EstiloNota
- store.ts
- Etapa
- Instrument
- .aMono
- MuestrasTest.kt
- actualizar.cts
- geometria.ts
- PartituraPantalla.kt
- assertequals
- Landing.tsx
- colores.ts
- Transport
- editor.ts
- Presentacion.kt
- edit.ts
- ExportarPantalla.kt
- Etapa
- nube.ts
- fingering.ts
- Conversiones
- demos-midi.mjs
- main.ts
- main.ts
- audio/src/index.ts
- hornear.py
- CopiarModelos
- piano.mjs
- GrabarPantalla.kt
- audio/src/index.ts
- practice/src/index.ts
- @playwright/test
- web/vite.config.ts
- Nube
- InstrumentosTest.kt
- Sintes
- guitar.ts
- web/package.json
- Error: Impromptu se cierra en la cola de conversiones (índice -1)
- beatGrid
- key.ts
- Sampler
- alinear.ts
- DetectorBateria
- escena.ts
- plan.ts
- WaitMode
- Estudio.tsx
- MicrofonoPantalla.kt
- scripts
- ref_node_fs
- notation/src/index.ts
- muestras.mjs
- .asignar
- Puente
- ServicioTrabajos.kt
- Pieza
- .tecnica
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
- guitarras3d/LEEME.md

## God Nodes (most connected - your core abstractions)
1. `Visualizer` - 63 edges
2. `createNoteEvent()` - 62 edges
3. `Estudio()` - 55 edges
4. `Take` - 52 edges
5. `useStudio` - 52 edges
6. `NoteEvent` - 50 edges
7. `Nota` - 48 edges
8. `Button()` - 45 edges
9. `createTrack()` - 43 edges
10. `createTake()` - 40 edges

## Surprising Connections (you probably didn't know these)
- `2026-12-20 · Cuenta y nube (Supabase) y piano "estudio" (pedido 69)` --references--> `NubeTest`  [INFERRED]
  docs/BITACORA.md → apps/mobile/app/src/test/java/com/mamutherd/impromptu/NubeTest.kt
- `2026-11-17 · Fase 5 · Audio a notas` --references--> `transcribe()`  [INFERRED]
  docs/BITACORA.md → packages/transcribe/src/transcribe.ts
- `ADR-009 · Piano propio con Web Audio en lugar de `@tonejs/piano`` --references--> `Piano`  [INFERRED]
  docs/DECISIONES.md → packages/audio/src/piano.ts
- `ADR-011 · Líneas de compás y pulso en el visualizador` --references--> `beatGrid()`  [INFERRED]
  docs/DECISIONES.md → packages/core/src/meter.ts
- `2026-12-20 · La guitarra 3D por fin funciona: notas cayendo, cuerdas que vibran y la Negra sin deslumbrar` --references--> `asignarTrastes()`  [INFERRED]
  docs/BITACORA.md → packages/core/src/guitar.ts

## Import Cycles
- None detected.

## Communities (198 total, 56 thin omitted)

### Community 0 - "ui/src/index.ts"
Cohesion: 0.10
Nodes (16): ButtonProps, IconButtonProps, ChipOption, Chips(), ChipsProps, DeviceIndicator(), DeviceIndicatorProps, LcdProps (+8 more)

### Community 1 - "ownAudio.ts"
Cohesion: 0.13
Nodes (24): COLORES, Componentes(), Formato, FORMATOS, Muestra(), Pestana, PESTANAS, Seccion() (+16 more)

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
Cohesion: 0.07
Nodes (33): ScoreTab, ScoreTab, download(), Meter, METERS, ScoreTab(), SOURCE_TEXT, VISTAS_TAB (+25 more)

### Community 15 - "media/package.json"
Cohesion: 0.13
Nodes (17): dependencies, @impromptu/core@workspace:*, description, devDependencies, typescript@catalog:, vitest@catalog:, exports, @impromptu/core (+9 more)

### Community 16 - "midi/package.json"
Cohesion: 0.11
Nodes (20): dependencies, @impromptu/core@workspace:*, midi-file@catalog:, description, devDependencies, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+12 more)

### Community 17 - "render/package.json"
Cohesion: 0.09
Nodes (24): dependencies, @impromptu/core@workspace:*, pixi.js@catalog:, three@0.187.0, description, devDependencies, @types/three@0.187.0, typescript@catalog: (+16 more)

### Community 18 - "transcribeStore.ts"
Cohesion: 0.05
Nodes (63): conInstrumento(), tomaDeGolpes(), LiveListener, resample(), avances, Conversion, mb(), Model (+55 more)

### Community 19 - "Visualizer"
Cohesion: 0.10
Nodes (8): Rasgueo, VisualSettings, hexToNumber(), azar(), hashId(), lighten(), luminance(), Visualizer

### Community 20 - "studio/live.ts"
Cohesion: 0.10
Nodes (23): BackgroundChoice, BACKGROUNDS, TO_BACKGROUND, AudioStatus, engine, NOMBRE_BANCO, PIANO_ESTUDIO_URL, live (+15 more)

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
Cohesion: 0.06
Nodes (16): Pedal, TipoPedal, Sostenuto, Sustain, UnaCorda, Formato, Leido, Smf (+8 more)

### Community 31 - "vercel.json"
Cohesion: 0.25
Nodes (7): buildCommand, framework, headers, installCommand, outputDirectory, rewrites, $schema

### Community 32 - "import.ts"
Cohesion: 0.08
Nodes (27): DEMO_PIECES, demoPieces, describeWarning(), LOCAL_PIECES, localPieces, OpenedTake, prettyName(), IdFactory (+19 more)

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
Cohesion: 0.28
Nodes (14): spell(), ALTERADAS, bateriaXml(), documento(), esc(), Escritura, guitarraXml(), metronomo() (+6 more)

### Community 54 - "transkun/worker.ts"
Cohesion: 0.18
Nodes (21): continuousBernoulliMean(), finishEvents(), Interval, mergeSegment(), segmentNotes(), TkNote, viterbiBackward(), fft() (+13 more)

### Community 55 - "export/src/export.ts"
Cohesion: 0.07
Nodes (52): ADR-0004, dependencies, @impromptu/audio@workspace:*, @impromptu/core@workspace:*, @impromptu/render@workspace:*, mediabunny@catalog:, description, devDependencies (+44 more)

### Community 56 - "LivePlayer"
Cohesion: 0.17
Nodes (3): 2026-11-16 · Fase 2 · Teclado en vivo, pedales y modo en vivo, LivePlayer, Strikeable

### Community 57 - "SettingsPanel.tsx"
Cohesion: 0.06
Nodes (22): AFINACIONES_UI, BACKGROUNDS, BRILLO_DE, CALIDADES, CAMARAS_3D, ESTILOS_TECLADO, HAND_SIZES, KEYBOARDS (+14 more)

### Community 60 - "separar/worker.ts"
Cohesion: 0.06
Nodes (52): dependencies, @impromptu/core@workspace:*, onnxruntime-web@1.31.1, @spotify/basic-pitch@1.0.1, @tensorflow/tfjs@3.21.0, description, devDependencies, @impromptu/audio@workspace:* (+44 more)

### Community 62 - "NoteEvent"
Cohesion: 0.08
Nodes (37): PiezaWeb, ADR-0003, ADR-0020, 2026-12-20 (noche) · Las técnicas de guitarra se ven en 3D, ADR-003 · Modelo de datos con mano, dedo, pedal e instrumento desde el inicio, KEYBOARD_61, NoteInput, takeEnd() (+29 more)

### Community 63 - "Impromptu"
Cohesion: 0.15
Nodes (9): formatoTiempo(), Impromptu, GrabarPantalla(), BarraTiempo(), ColorConNumeros(), Lienzo(), PanelDiseno(), PiezaPantalla() (+1 more)

### Community 64 - "core/src/index.ts"
Cohesion: 0.18
Nodes (14): KeyboardRange, applyCurve(), LiveEvent, normalizeMessage(), DeviceProfile, GENERIC_PROFILE, profileFor(), PROFILES (+6 more)

### Community 65 - "keyboard-layout.ts"
Cohesion: 0.10
Nodes (27): CameraState, CameraVideo, ADR-0006, KeyboardCalibration, calibratedKeyboard(), calibratedKeyLine(), coverRect(), VideoRect (+19 more)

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

### Community 70 - "LiveSession"
Cohesion: 0.11
Nodes (7): startCameraRecording(), stopCameraRecording(), liveNow(), LiveSession, Clicker, Recorder, toMicro()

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

### Community 80 - "Components.kt"
Cohesion: 0.09
Nodes (6): Interruptor(), Lcd(), Logo(), PuntoRec(), C3, Tipos

### Community 81 - "visualizer.ts"
Cohesion: 0.11
Nodes (22): 2026-11-17 · Fase 7 · Tutoriales y práctica, KeyboardLayout, BASE_LOOKAHEAD, Direction, forEachNoteIn(), FrameLayout, frameLayout(), indexNotes() (+14 more)

### Community 82 - "main.cts"
Cohesion: 0.25
Nodes (8): createSplash(), createWindow(), ADR-0018, inside(), ISOLATION, menu(), send(), serve()

### Community 83 - "MainActivity.kt"
Cohesion: 0.06
Nodes (15): Ajustes, App(), Exportar, Grabar, importarMidi(), Inicio, MainActivity, Microfono (+7 more)

### Community 84 - "DECISIONES (ADRs)"
Cohesion: 0.10
Nodes (20): ADR-001 · Web primero, una sola base de código, ADR-002 · Todo se procesa en el equipo del usuario, ADR-004 · Exportación por render offline determinista, ADR-005 · PixiJS para el visualizador, ADR-006 · Identidad C3 · Consola ámbar, ADR-007 · Licencias no comerciales fuera del núcleo, ADR-008 · Tres productos: web, PC y celular instalable, sin conexión, ADR-009 · Piano propio con Web Audio en lugar de `@tonejs/piano` (+12 more)

### Community 85 - "Sintes"
Cohesion: 0.12
Nodes (12): Sintes, Timbre, Acero, Bajo, Electrica, Nylon, Voz, Instrumento (+4 more)

### Community 86 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, types, verbatimModuleSyntax, extends, include, ../../tsconfig.base.json

### Community 87 - "Estado"
Cohesion: 0.20
Nodes (7): Bajando, Estado, Fallo, Instalacion, Lista, PreparandoIa, Quieta

### Community 89 - "Secuencia"
Cohesion: 0.13
Nodes (3): E, Motor, Secuencia

### Community 90 - "Guitarra3D"
Cohesion: 0.13
Nodes (4): espacio(), Guitarra3D, trazarCinta(), ponerNeon()

### Community 91 - "Transkun.kt"
Cohesion: 0.08
Nodes (8): Cancelada, Constantes, Decodificacion, Espectro, Evento, Modelos, Transkun, TranskunTest

### Community 92 - "compilerOptions"
Cohesion: 0.29
Nodes (6): compilerOptions, noEmit, outDir, rootDir, extends, ./tsconfig.json

### Community 93 - "piano.ts"
Cohesion: 0.13
Nodes (15): AudioState, note(), Piano, allSampleNames(), CalidadPiano, CAPAS_POR_CALIDAD, DEFAULT_LAYERS, DEFAULT_SAMPLE_BASE (+7 more)

### Community 94 - "transcribe/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 95 - "createNoteEvent"
Cohesion: 0.07
Nodes (46): aTake(), CHORDS, createDemoBateria(), createDemoGuitarra(), createDemoPiece(), MELODY, Vista, VISTAS (+38 more)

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
Cohesion: 0.09
Nodes (11): ColaConversiones(), FilaEsperando(), FilaTrabajando(), relojDeCuadros(), Avance(), Confirmar(), Encabezado(), Panel() (+3 more)

### Community 101 - "estilos-nota.ts"
Cohesion: 0.08
Nodes (35): SIMBOLO_TECNICA, aclarar(), Ctx, DELGADEZ, dibujar(), esEstiloNuevo(), EstiloNuevo, fract() (+27 more)

### Community 102 - "InicioPantalla.kt"
Cohesion: 0.10
Nodes (12): VideoGuardado, Videos, BotonIcono(), Accion(), AvisoActualizacion(), EstadoTeclado(), FilaPieza(), FilaVideo() (+4 more)

### Community 103 - "web/vite.config.ts"
Cohesion: 0.14
Nodes (6): brandDir, CARPETAS_SONIDO, isolation, sonidosDir, TIPOS, brand

### Community 105 - "AudioEngine"
Cohesion: 0.14
Nodes (4): AudioEngine, lowerBound(), avisarDescarga(), terminarDescarga()

### Community 106 - "EstiloNota"
Cohesion: 0.09
Nodes (17): Grupo, Convertidas, Grabadas, Midi, Todo, Videos, EstiloNota, Bloque (+9 more)

### Community 107 - "store.ts"
Cohesion: 0.08
Nodes (37): CalibrateDialog(), NAMES, noteName(), PitchField(), Step, STEPS, chunks, startCamera() (+29 more)

### Community 108 - "Etapa"
Cohesion: 0.09
Nodes (30): sonidos(), BUG-001 · El audio propio y el video se sincronizaban con el desfase al revés, BUG-002 · Celular: al cancelar la conversión de una grabación, la app se queda "grabando" y se traba, BUG-003 · Celular: no hay un botón claro para volver, y el "atrás" de Android cierra la app, BUG-004 · Celular: la app se cierra al convertir una grabación, BUG-005 · Celular: el video exportado sale con el audio corrido (~2 s), BUG-006 · La tablatura del bajo salía con 6 líneas y las notas en cuerdas equivocadas, BUG-007 · En la web, la batería grabada nunca se escuchaba (sonaba la sintetizada) (+22 more)

### Community 109 - "Instrument"
Cohesion: 0.16
Nodes (16): HIHAT_ABIERTO, PiezaBateria, piezaDeNota(), PIEZAS_BATERIA, POR_NOTA, Baqueta, baquetas(), PIES (+8 more)

### Community 110 - ".aMono"
Cohesion: 0.21
Nodes (3): Decodificar, Floats, Pcm

### Community 111 - "MuestrasTest.kt"
Cohesion: 0.13
Nodes (7): BancoGrabado, Capa, Manifiesto, Muestras, Zona, MuestrasTest, 2026-11-19 · Pedido 25: sonidos grabados de guitarra, bajo y batería

### Community 112 - "actualizar.cts"
Cohesion: 0.33
Nodes (7): actualizarAlAbrir(), Asset, bajar(), buscarActualizacion(), esMasNueva(), Release, ultimoRelease()

### Community 113 - "geometria.ts"
Cohesion: 0.25
Nodes (11): ANCHO_CEJUELA, ANCHO_FINAL, anchoEn(), ANCHOS_REALES, centroTraste(), cuerdaZ(), ESCALA, MARCAS (+3 more)

### Community 114 - "PartituraPantalla.kt"
Cohesion: 0.16
Nodes (5): BarraVideo(), compartirArchivo(), compartirTexto(), PartituraPantalla(), WebViewClient

### Community 115 - "assertequals"
Cohesion: 0.18
Nodes (5): Actualizador, esMasNueva(), Version, ActualizadorTest, 2026-12-20 · Release v0.2.0 en GitHub, actualizador, piano solo cuando se usa y cámara de guitarra tipo Whammy

### Community 116 - "Landing.tsx"
Cohesion: 0.06
Nodes (47): MAMUT_HERD, MamutHerdSello(), PROPORCION, cargarNube(), CuentaPanel(), Cuenta, useCuenta, abrirPantalla() (+39 more)

### Community 117 - "colores.ts"
Cohesion: 0.13
Nodes (20): ColorField(), PARTES, Props, aHex(), AjustesColor, ARCOIRIS_12, colorSegunModo(), deGrupo() (+12 more)

### Community 119 - "editor.ts"
Cohesion: 0.12
Nodes (12): BarraEdicion, Edicion, estilosEditor(), FIGURAS, hacerSeleccionable(), nombreNota(), NOMBRES, NotaGrafica (+4 more)

### Community 120 - "Presentacion.kt"
Cohesion: 0.10
Nodes (5): notasCayendo(), PresentacionPantalla(), Punto(), Icono(), Iconos

### Community 121 - "edit.ts"
Cohesion: 0.26
Nodes (13): autoAssign(), hasNoHands(), mapNotes(), NoteMap, refinger(), removeNotes(), resizeNotes(), setFinger() (+5 more)

### Community 122 - "ExportarPantalla.kt"
Cohesion: 0.09
Nodes (12): Campo(), CuentaPanel(), ExportarPantalla(), Formato, Cuadrado, Horizontal, Vertical, par() (+4 more)

### Community 123 - "Etapa"
Cohesion: 0.15
Nodes (11): Etapa, Armando, Descargando, Escuchando, Esperando, Leyendo, Preparando, Separando (+3 more)

### Community 124 - "nube.ts"
Cohesion: 0.13
Nodes (33): conMediosLocales(), entrarConCodigo(), fechaDe(), fila(), guardarSincronizadas(), iniciarCuenta(), leerSincronizadas(), marcarBorrada() (+25 more)

### Community 125 - "fingering.ts"
Cohesion: 0.15
Nodes (18): ADR-0012, Finger, chordOptions(), FingeringOptions, FINGERS, isBlack(), linkCost(), ownCost() (+10 more)

### Community 126 - "Conversiones"
Cohesion: 0.14
Nodes (4): AvanceSuave, Conversiones, Terminada, TrabajoConversion

### Community 127 - "demos-midi.mjs"
Cohesion: 0.17
Nodes (12): acordes, bajo, funk, guitarra, guitarraMelodia, melodia, midi(), piezas (+4 more)

### Community 128 - "main.ts"
Cohesion: 0.12
Nodes (11): cuadro(), paraVideo(), aRedondas(), CursorOsmd, FinesDeRenglon, leerRecorrido(), LineaDeLectura, posicionEn() (+3 more)

### Community 129 - "main.ts"
Cohesion: 0.24
Nodes (13): aplicar(), baseMs, compasActual, dibujar(), elegir(), enVivo(), futuro, guardar() (+5 more)

### Community 130 - "audio/src/index.ts"
Cohesion: 0.14
Nodes (19): archivosDe(), Banco, bancoDe(), CapaBateria, golpeBateria(), Manifiesto, zonas, ZonaCuerda (+11 more)

### Community 132 - "CopiarModelos"
Cohesion: 0.10
Nodes (7): CopiarModelos, compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 133 - "piano.mjs"
Cohesion: 0.18
Nodes (8): CAPAS, cola, convertir(), ejecutar, NOMBRES, paralelos, TECLAS, trabajos

### Community 134 - "GrabarPantalla.kt"
Cohesion: 0.13
Nodes (3): HojaEnVivo(), object@L218, WebViewClient

### Community 135 - "audio/src/index.ts"
Cohesion: 0.28
Nodes (12): ActiveVoice, LiveVoiceHandle, LoadProgress, MAX_VOICES, PANEL_SUSTAIN_MAX, PianoOptions, takeVoices(), pedalDownRanges() (+4 more)

### Community 136 - "practice/src/index.ts"
Cohesion: 0.24
Nodes (11): PracticeState, rebuild(), Hand, alcance(), avg(), Estado, HandOptions, separateHands() (+3 more)

### Community 139 - "web/vite.config.ts"
Cohesion: 0.12
Nodes (17): devDependencies, @types/node@catalog:, @types/react@catalog:, @types/react-dom@catalog:, typescript@catalog:, vite@catalog:, vite-plugin-pwa@catalog:, @vitejs/plugin-react@catalog: (+9 more)

### Community 140 - "Nube"
Cohesion: 0.13
Nodes (12): Estado, Codigo, Dentro, Fuera, Local, Nube, Plan, planear() (+4 more)

### Community 148 - "Sintes"
Cohesion: 0.17
Nodes (3): cadenaMaestra(), VOLUMEN_EXTRA, Sintes

### Community 152 - "guitar.ts"
Cohesion: 0.22
Nodes (12): 2026-12-20 · La guitarra 3D por fin funciona: notas cayendo, cuerdas que vibran y la Negra sin deslumbrar, Afinacion, agrupar(), asignarTrastes(), Forma, formas(), manosPara(), Posicion (+4 more)

### Community 155 - "web/package.json"
Cohesion: 0.20
Nodes (9): @impromptu/audio@workspace:*, opensheetmusicdisplay@2.2.1, description, @impromptu/audio, opensheetmusicdisplay, name, private, type (+1 more)

### Community 156 - "Error: Impromptu se cierra en la cola de conversiones (índice -1)"
Cohesion: 0.40
Nodes (4): Arreglo sugerido, Causa (probable), El error, Error: Impromptu se cierra en la cola de conversiones (índice -1)

### Community 157 - "beatGrid"
Cohesion: 0.23
Nodes (9): Beat, beatAt(), beatGrid(), tempoAt(), Seconds, TempoPoint, rasgueos(), nota() (+1 more)

### Community 158 - "key.ts"
Cohesion: 0.20
Nodes (10): correlation(), estimateKey(), FLAT_ALTER, FLAT_NAMES, Key, MAJOR, MAJOR_FIFTHS, MINOR (+2 more)

### Community 159 - "Sampler"
Cohesion: 0.10
Nodes (6): Salamander, Avance, Ia, Modelo, Paquetes, Sonido

### Community 160 - "alinear.ts"
Cohesion: 0.31
Nodes (6): Alineacion, alinear(), cruz(), ejesPrincipales(), por(), Vec3

### Community 161 - "DetectorBateria"
Cohesion: 0.42
Nodes (3): Bandas, DetectorBateria, Golpe

### Community 163 - "escena.ts"
Cohesion: 0.12
Nodes (15): AjusteCamara, BLANCO, CamaraGuitarra, formaClavijero(), formaCuerpo(), NotaCuerda, NotaVisible, OpcionesGuitarra3D (+7 more)

### Community 164 - "plan.ts"
Cohesion: 0.38
Nodes (5): comparar(), Local, Plan, planear(), Remota

### Community 166 - "Estudio.tsx"
Cohesion: 0.06
Nodes (69): onMenuAction(), lockOrientation(), Ajustes(), Girar(), Grabando(), Inicio(), Miniatura(), Mode (+61 more)

### Community 168 - "MicrofonoPantalla.kt"
Cohesion: 0.15
Nodes (7): BotonGrabar(), Consejos(), EstadoGrabacion(), GrabadoraMic, MicrofonoPantalla(), Onda(), rememberPedirNotificaciones()

### Community 169 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, compile, dev, dist, electron:get, typecheck

### Community 170 - "ref_node_fs"
Cohesion: 0.19
Nodes (6): androidEnv, r, r, { version }, outDir, [width = 1920, height = 1080, fps = 60]

### Community 171 - "notation/src/index.ts"
Cohesion: 0.16
Nodes (26): 2026-11-18 (tarde) · Pedidos de Jacobo tras probar la app, partitura(), buildScore(), FIGURES, Measure, measureEvents(), mergePedalChanges(), NoteType (+18 more)

### Community 174 - "muestras.mjs"
Cohesion: 0.26
Nodes (11): BATERIA, bateria(), CAPAS_BATERIA, convertir(), cuerdas(), DESTINO, leerSfz(), nombreNota() (+3 more)

### Community 175 - ".asignar"
Cohesion: 0.13
Nodes (12): Nota, Bateria, Forma, Guitarra, Pieza, Posicion, Estado, Manos (+4 more)

### Community 179 - "ServicioTrabajos.kt"
Cohesion: 0.05
Nodes (9): Estado, Exportacion, Fallo, Lista, Quieta, Trabajando, object@L150, ServicioTrabajos (+1 more)

### Community 181 - "Pieza"
Cohesion: 0.11
Nodes (10): Origen, Audio, Microfono, Midi, Teclado, Pieza, Borrada, Cambio (+2 more)

### Community 183 - ".tecnica"
Cohesion: 0.60
Nodes (3): desplazamientoBend(), nombreTecnica(), suave()

### Community 188 - "Lo que queda (resumen al 2026-11-17)"
Cohesion: 0.22
Nodes (8): App de Android NATIVA (decidido por Jacobo, 2026-11-17; construida el 2026-11-18, ADR-019, sin verificar en un celular), Decisiones de Jacobo abiertas, Lo que queda (resumen al 2026-11-17), Para que pruebe Jacobo, Para subir a Hugging Face (P15 y P21), Pedidos de Jacobo después de probar las apps (2026-11-17), PENDIENTES — decisiones e insumos de Jacobo, Por construir

### Community 195 - "Exportador.kt"
Cohesion: 0.08
Nodes (7): Banco, Limitador, Sampler, Voz, Exportador, Paquete, SuperficieGl

### Community 197 - "Plantilla"
Cohesion: 0.08
Nodes (22): leerPiezas(), PiezasViejasTest, SeparadorTest, 2026-11-16 · Fase 1 · Visualizador desde un MIDI, 2026-11-16 · Planeación, 2026-11-17 · Fase 4 · Manos y dedos, 2026-11-17 · Fase 5 · Audio a notas, 2026-11-17 · Fase 5 (continuación) · Piano con pedal, micrófono en vivo y Mamut Herd (+14 more)

## Knowledge Gaps
- **83 isolated node(s):** `ADR-0004`, `Quieta`, `Ia`, `On`, `Partitura` (+78 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1188 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **56 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Lo que dijo Jacobo al probar la app nativa (2026-11-18)` connect `Plantilla` to `main.ts`, `EstiloNota`, `Nube`, `colores.ts`, `.marcar`, `Lo que queda (resumen al 2026-11-17)`, `NoteEvent`?**
  _High betweenness centrality (0.282) - this node is a cross-community bridge._
- **What connects `ADR-0004`, `Quieta`, `Ia` to the rest of the system?**
  _83 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ui/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09982174688057041 - nodes in this community are weakly interconnected._
- **Why does `NubeTest` connect `Nube` to `Plantilla`, `Pieza`, `Teclado.kt`, `.asignar`?**
  _High betweenness centrality (0.231) - this node is a cross-community bridge._
- **Should `ownAudio.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12561576354679804 - nodes in this community are weakly interconnected._
- **Why does `Pieza` connect `Pieza` to `Exportador.kt`, `Plantilla`, `GrabarPantalla.kt`, `InicioPantalla.kt`, `EstiloNota`, `Nube`, `.asignar`, `ServicioTrabajos.kt`, `Secuencia`, `ExportarPantalla.kt`, `Teclado.kt`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._