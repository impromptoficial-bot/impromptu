# Graph Report - impromptu  (2026-12-23)

## Corpus Check
- 409 files · ~274,286 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 255 file(s) not represented in the graph (top: .flac 175, .css 38, .mid 9)

## Summary
- 3840 nodes · 9369 edges · 218 communities (151 shown, 67 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 203 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `149eb472`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ui/src/index.ts
- studio/live.ts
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
- LiveSession
- transcribe/src/index.ts
- Visualizer
- Estudio.tsx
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
- Instrument
- Presentacion.kt
- export/src/export.ts
- LivePlayer
- SettingsPanel.tsx
- transcribe/package.json
- transcribe/README.md
- mano3d.ts
- MicrofonoPantalla.kt
- midi/src/index.ts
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
- separar/worker.ts
- visualizer.ts
- main.cts
- MainActivity.kt
- DECISIONES (ADRs)
- Sintes
- compilerOptions
- Estado
- Nota
- Secuencia
- Guitarra3D
- Transkun.kt
- compilerOptions
- audio/src/index.ts
- transcribe/tsconfig.json
- createNoteEvent
- Nota
- notation/tsconfig.json
- dev.mjs
- bateria3d/escena.ts
- estilos-nota.ts
- PiezaPantalla.kt
- web/vite.config.ts
- BasicPitch
- AudioEngine
- EstiloNota
- Piano
- Etapa
- edit.ts
- Teclado.kt
- transkun/worker.ts
- actualizar.cts
- alinear.ts
- Sampler
- Plantilla
- Landing.tsx
- colores.ts
- PartituraPantalla.kt
- render/src/index.ts
- Comun.kt
- Celular.tsx
- panel.ts
- InicioPantalla.kt
- Celular.tsx
- NoteEvent
- Conversiones
- demos-midi.mjs
- main.ts
- transcribeStore.ts
- Transkun.kt
- hornear.py
- CopiarModelos
- piano.mjs
- guitarra3d/escena.ts
- Impromptu
- HojaVideo.kt
- @playwright/test
- web/vite.config.ts
- Nube.kt
- .convertirOtro
- Lo que queda (resumen al 2026-11-17)
- musicxml.ts
- render/package.json
- web/package.json
- Error: Impromptu se cierra en la cola de conversiones (índice -1)
- Transport
- PiezasViejasTest.kt
- Sampler
- scene.ts
- MuestrasTest.kt
- export/package.json
- core/src/index.ts
- InstrumentosTest.kt
- ActualizadorTest.kt
- polvo.ts
- ExportDialog.tsx
- Salamander
- Etapa
- notation/src/index.ts
- Icono
- muestras.mjs
- .asignar
- Videos.kt
- DetectorBateria
- maestro.ts
- ServicioTrabajos.kt
- Pieza
- .normalizar
- rasgueos3d.ts
- @impromptu/core@workspace:*
- @impromptu/export@workspace:*
- Estado
- @impromptu/notation@workspace:*
- @impromptu/practice@workspace:*
- @impromptu/transcribe@workspace:*
- @impromptu/ui@workspace:*
- react-dom
- LEEME.md
- Exportador.kt
- SeparadorTest
- Motor.kt
- .aMono
- bateria.ts
- AvanceSuave
- guitarras3d/LEEME.md
- plan.ts
- AvanceSuave
- suave
- main.ts
- transkun/transcribe.ts
- Actualizador
- Resplandor
- src/worker.ts
- Dibujante
- scripts
- LiveListener
- presencia.ts

## God Nodes (most connected - your core abstractions)
1. `Visualizer` - 68 edges
2. `createNoteEvent()` - 62 edges
3. `Take` - 58 edges
4. `NoteEvent` - 57 edges
5. `useStudio` - 56 edges
6. `Estudio()` - 55 edges
7. `Button()` - 51 edges
8. `Nota` - 48 edges
9. `Guitarra3D` - 48 edges
10. `createTrack()` - 43 edges

## Surprising Connections (you probably didn't know these)
- `2026-12-20 · Cuenta y nube (Supabase) y piano "estudio" (pedido 69)` --references--> `NubeTest`  [INFERRED]
  docs/BITACORA.md → apps/mobile/app/src/test/java/com/mamutherd/impromptu/NubeTest.kt
- `ADR-009 · Piano propio con Web Audio en lugar de `@tonejs/piano`` --references--> `Piano`  [INFERRED]
  docs/DECISIONES.md → packages/audio/src/piano.ts
- `2026-12-20 · La guitarra 3D por fin funciona: notas cayendo, cuerdas que vibran y la Negra sin deslumbrar` --references--> `asignarTrastes()`  [INFERRED]
  docs/BITACORA.md → packages/core/src/guitar.ts
- `2026-11-17 · Fase 5 · Audio a notas` --references--> `transcribe()`  [INFERRED]
  docs/BITACORA.md → packages/transcribe/src/transcribe.ts
- `2026-12-20 · Release v0.2.0 en GitHub, actualizador, piano solo cuando se usa y cámara de guitarra tipo Whammy` --references--> `ActualizadorTest`  [INFERRED]
  docs/BITACORA.md → apps/mobile/app/src/test/java/com/mamutherd/impromptu/ActualizadorTest.kt

## Import Cycles
- None detected.

## Communities (218 total, 67 thin omitted)

### Community 0 - "ui/src/index.ts"
Cohesion: 0.07
Nodes (29): COLORES, Componentes(), Formato, FORMATOS, Muestra(), Pestana, PESTANAS, Seccion() (+21 more)

### Community 1 - "studio/live.ts"
Cohesion: 0.05
Nodes (59): BackgroundChoice, BACKGROUNDS, TO_BACKGROUND, AudioStatus, engine, NOMBRE_BANCO, PIANO_ESTUDIO_URL, CalibrateDialog() (+51 more)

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
Cohesion: 0.14
Nodes (22): ScoreTab, download(), Meter, METERS, ScoreTab(), SOURCE_TEXT, VISTAS_TAB, Burbuja() (+14 more)

### Community 15 - "media/package.json"
Cohesion: 0.13
Nodes (17): dependencies, @impromptu/core@workspace:*, description, devDependencies, typescript@catalog:, vitest@catalog:, exports, @impromptu/core (+9 more)

### Community 16 - "midi/package.json"
Cohesion: 0.11
Nodes (20): dependencies, @impromptu/core@workspace:*, midi-file@catalog:, description, devDependencies, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+12 more)

### Community 17 - "LiveSession"
Cohesion: 0.13
Nodes (4): liveNow(), LiveSession, Clicker, WebMidiInput

### Community 18 - "transcribe/src/index.ts"
Cohesion: 0.13
Nodes (25): NotesOptions, RawNote, separarInstrumento(), DEFAULT_PARAMS, dropWorker(), getWorker(), isTranscriberReady(), MODEL_RATE (+17 more)

### Community 19 - "Visualizer"
Cohesion: 0.09
Nodes (13): CameraState, CameraVideo, KeyboardCalibration, Rasgueo, noteRect(), VisualSettings, hexToNumber(), azar() (+5 more)

### Community 20 - "Estudio.tsx"
Cohesion: 0.10
Nodes (39): ASPECTS, ESCUCHAR, Estudio(), NOMBRE_HOJA, SPEEDS, tabsPara(), AudioSection(), fmt() (+31 more)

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

### Community 32 - "core/src/index.ts"
Cohesion: 0.09
Nodes (24): pedalKindFromCC(), exportMidi(), noteEvents(), PEDAL_CC, pedalEvents(), secondsToTicks(), Timed, toTrack() (+16 more)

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

### Community 48 - "Instrument"
Cohesion: 0.08
Nodes (33): acordesDeGuitarra(), LETRAS, nombrarAcorde(), SILABAS, TIPOS, HIHAT_ABIERTO, PiezaBateria, piezaDeNota() (+25 more)

### Community 54 - "Presentacion.kt"
Cohesion: 0.08
Nodes (12): ColaConversiones(), FilaEsperando(), FilaTrabajando(), relojDeCuadros(), Cabeza(), PaquetesPantalla(), notasCayendo(), PresentacionPantalla() (+4 more)

### Community 55 - "export/src/export.ts"
Cohesion: 0.16
Nodes (33): bateria3dParaVideo(), chooseFormat(), conSilencio(), DecodedFrame, ExportError, ExportFailure, ExportOptions, ExportProgress (+25 more)

### Community 56 - "LivePlayer"
Cohesion: 0.17
Nodes (3): LivePlayer, Strikeable, LiveVoiceHandle

### Community 57 - "SettingsPanel.tsx"
Cohesion: 0.08
Nodes (32): useAudio, LuzPiano(), PolvoDeLuz(), Opciones(), AFINACIONES_UI, BACKGROUNDS, BRILLO_DE, CAMARAS_3D (+24 more)

### Community 60 - "transcribe/package.json"
Cohesion: 0.09
Nodes (27): dependencies, @impromptu/core@workspace:*, onnxruntime-web@1.31.1, @spotify/basic-pitch@1.0.1, @tensorflow/tfjs@3.21.0, description, devDependencies, @impromptu/audio@workspace:* (+19 more)

### Community 62 - "mano3d.ts"
Cohesion: 0.09
Nodes (33): AcordeMano, agrupar(), asignarDedos(), Dedo, elegirPosiciones(), Grupo, lugarEn(), NotaGrupo (+25 more)

### Community 63 - "MicrofonoPantalla.kt"
Cohesion: 0.13
Nodes (7): BotonGrabar(), Consejos(), EstadoGrabacion(), GrabadoraMic, MicrofonoPantalla(), Onda(), rememberPedirNotificaciones()

### Community 64 - "midi/src/index.ts"
Cohesion: 0.15
Nodes (17): 2026-11-16 · Fase 2 · Teclado en vivo, pedales y modo en vivo, IdFactory, ImportOptions, applyCurve(), LiveEvent, normalizeMessage(), DeviceProfile, GENERIC_PROFILE (+9 more)

### Community 65 - "render/src/index.ts"
Cohesion: 0.18
Nodes (14): KeyboardRange, calibratedKeyboard(), calibratedKeyLine(), coverRect(), VideoRect, BLACK, BLACK_LENGTH, BLACK_OFFSET (+6 more)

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

### Community 70 - "ExportarPantalla.kt"
Cohesion: 0.13
Nodes (14): AvanceExportacion(), Estado, Exportacion, ExportarPantalla(), Fallo, Formato, Cuadrado, Horizontal (+6 more)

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
Cohesion: 0.18
Nodes (6): aclarar(), conAlfa(), frac(), oscurecer(), Paleta, PintorNotas

### Community 79 - "Flujos principales"
Cohesion: 0.40
Nodes (5): En vivo y OBS, Exportar video, Flujos principales, Grabar en vivo, Transcripción (fase 5)

### Community 80 - "separar/worker.ts"
Cohesion: 0.17
Nodes (22): PARTE_DE, SepararEtapa, BINS, cuadrosDe(), espectroCuadro(), F, Fft, HOP (+14 more)

### Community 81 - "visualizer.ts"
Cohesion: 0.11
Nodes (21): Beat, rasgueos(), nota(), pulsos, COLOR_BAQUETA, installLabelFont(), makeBeamTexture(), makeCristalTexture() (+13 more)

### Community 82 - "main.cts"
Cohesion: 0.25
Nodes (8): createSplash(), createWindow(), ADR-0018, inside(), ISOLATION, menu(), send(), serve()

### Community 83 - "MainActivity.kt"
Cohesion: 0.06
Nodes (14): Ajustes, App(), Exportar, Grabar, importarMidi(), Inicio, MainActivity, Microfono (+6 more)

### Community 84 - "DECISIONES (ADRs)"
Cohesion: 0.10
Nodes (19): ADR-001 · Web primero, una sola base de código, ADR-002 · Todo se procesa en el equipo del usuario, ADR-004 · Exportación por render offline determinista, ADR-005 · PixiJS para el visualizador, ADR-006 · Identidad C3 · Consola ámbar, ADR-007 · Licencias no comerciales fuera del núcleo, ADR-008 · Tres productos: web, PC y celular instalable, sin conexión, ADR-009 · Piano propio con Web Audio en lugar de `@tonejs/piano` (+11 more)

### Community 85 - "Sintes"
Cohesion: 0.23
Nodes (7): Sintes, Timbre, Acero, Bajo, Electrica, Nylon, Voz

### Community 86 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, types, verbatimModuleSyntax, extends, include, ../../tsconfig.base.json

### Community 87 - "Estado"
Cohesion: 0.24
Nodes (7): Bajando, Estado, Fallo, Instalacion, Lista, PreparandoIa, Quieta

### Community 88 - "Nota"
Cohesion: 0.16
Nodes (8): Nota, Estado, Manos, Tecnicas, Golpe, Rasgueo, ManosYRasgueoTest, TecnicasTest

### Community 90 - "Guitarra3D"
Cohesion: 0.09
Nodes (6): Guitarra3D, lugarPanel(), PasoEscena, Rasgueo3D, Ritmo, tocar()

### Community 91 - "Transkun.kt"
Cohesion: 0.13
Nodes (6): Cancelada, Constantes, Decodificacion, Espectro, Evento, Transkun

### Community 92 - "compilerOptions"
Cohesion: 0.29
Nodes (6): compilerOptions, noEmit, outDir, rootDir, extends, ./tsconfig.json

### Community 93 - "audio/src/index.ts"
Cohesion: 0.13
Nodes (20): archivosDe(), Banco, bancoDe(), CapaBateria, golpeBateria(), Manifiesto, zonas, ZonaCuerda (+12 more)

### Community 94 - "transcribe/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 95 - "createNoteEvent"
Cohesion: 0.07
Nodes (45): CHORDS, createDemoBateria(), createDemoGuitarra(), createDemoPiece(), MELODY, Vista, VISTAS, ids() (+37 more)

### Community 97 - "Nota"
Cohesion: 0.25
Nodes (3): esNegra(), Opciones, Renderizador

### Community 98 - "notation/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 99 - "dev.mjs"
Cohesion: 0.12
Nodes (11): electron, require, desktopEnv, inherited, installer, r, require, androidEnv (+3 more)

### Community 100 - "bateria3d/escena.ts"
Cohesion: 0.06
Nodes (46): Baqueta, armarBateria(), armarTarima(), ARRIBA, chispeado(), Cuerpo, LACAS_BATERIA, lienzo() (+38 more)

### Community 101 - "estilos-nota.ts"
Cohesion: 0.11
Nodes (20): aclarar(), Ctx, DELGADEZ, dibujar(), esEstiloNuevo(), EstiloNuevo, ESTILOS_NUEVOS, fract() (+12 more)

### Community 102 - "PiezaPantalla.kt"
Cohesion: 0.09
Nodes (11): formatoTiempo(), GrabarPantalla(), HojaEnVivo(), object@L218, WebViewClient, BarraTiempo(), ColorConNumeros(), Lienzo() (+3 more)

### Community 103 - "web/vite.config.ts"
Cohesion: 0.12
Nodes (8): brandDir, CARPETAS_SONIDO, isolation, sonidosDir, TIPOS, brand, outDir, [width = 1920, height = 1080, fps = 60]

### Community 105 - "AudioEngine"
Cohesion: 0.13
Nodes (5): AudioEngine, lowerBound(), avisarDescarga(), terminarDescarga(), Voice

### Community 106 - "EstiloNota"
Cohesion: 0.09
Nodes (17): Grupo, Convertidas, Grabadas, Midi, Todo, Videos, EstiloNota, Bloque (+9 more)

### Community 107 - "Piano"
Cohesion: 0.11
Nodes (21): AudioState, note(), ActiveVoice, LoadProgress, MAX_VOICES, PANEL_SUSTAIN_MAX, Piano, PianoOptions (+13 more)

### Community 108 - "Etapa"
Cohesion: 0.08
Nodes (33): sonidos(), BUG-001 · El audio propio y el video se sincronizaban con el desfase al revés, BUG-002 · Celular: al cancelar la conversión de una grabación, la app se queda "grabando" y se traba, BUG-003 · Celular: no hay un botón claro para volver, y el "atrás" de Android cierra la app, BUG-004 · Celular: la app se cierra al convertir una grabación, BUG-005 · Celular: el video exportado sale con el audio corrido (~2 s), BUG-006 · La tablatura del bajo salía con 6 líneas y las notas en cuerdas equivocadas, BUG-007 · En la web, la batería grabada nunca se escuchaba (sonaba la sintetizada) (+25 more)

### Community 109 - "edit.ts"
Cohesion: 0.25
Nodes (14): autoAssign(), hasNoHands(), mapNotes(), NoteMap, refinger(), removeNotes(), resizeNotes(), setFinger() (+6 more)

### Community 110 - "Teclado.kt"
Cohesion: 0.14
Nodes (5): Control, EventoMidi, Off, On, Teclado

### Community 111 - "transkun/worker.ts"
Cohesion: 0.20
Nodes (19): continuousBernoulliMean(), finishEvents(), Interval, mergeSegment(), segmentNotes(), TkNote, viterbiBackward(), fft() (+11 more)

### Community 112 - "actualizar.cts"
Cohesion: 0.33
Nodes (7): actualizarAlAbrir(), Asset, bajar(), buscarActualizacion(), esMasNueva(), Release, ultimoRelease()

### Community 113 - "alinear.ts"
Cohesion: 0.31
Nodes (6): Alineacion, alinear(), cruz(), ejesPrincipales(), por(), Vec3

### Community 115 - "Plantilla"
Cohesion: 0.08
Nodes (22): 2026-11-16 · Fase 1 · Visualizador desde un MIDI, 2026-11-16 · Planeación, 2026-11-17 · Fase 4 · Manos y dedos, 2026-11-17 · Fase 5 · Audio a notas, 2026-11-17 · Fase 5 (continuación) · Piano con pedal, micrófono en vivo y Mamut Herd, 2026-11-17 · Fase 6 · Partitura, 2026-11-17 · Fase 8 · Apps de PC y Android, 2026-11-18 · Fase 8 · App de Android nativa (Kotlin + Compose) (+14 more)

### Community 116 - "Landing.tsx"
Cohesion: 0.06
Nodes (40): MAMUT_HERD, MamutHerdSello(), PROPORCION, abrirPantalla(), connectDesktopMenu(), DesktopBridge, MenuAction, requestConvertAudio() (+32 more)

### Community 117 - "colores.ts"
Cohesion: 0.14
Nodes (19): ColorField(), PARTES, Props, Lo que dijo Jacobo al probar la app nativa (2026-11-18), aHex(), AjustesColor, ARCOIRIS_12, colorSegunModo() (+11 more)

### Community 118 - "PartituraPantalla.kt"
Cohesion: 0.16
Nodes (5): BarraVideo(), compartirArchivo(), compartirTexto(), PartituraPantalla(), WebViewClient

### Community 119 - "render/src/index.ts"
Cohesion: 0.13
Nodes (25): EstilosPiano(), Muestra(), StudioState, ADR-0006, ModoColor, MODOS_COLOR, BASE, Cambios (+17 more)

### Community 120 - "Comun.kt"
Cohesion: 0.17
Nodes (17): AjustesPantalla(), Avance(), BotonIcono(), Confirmar(), Encabezado(), Panel(), PedirTexto(), CuentaPanel() (+9 more)

### Community 121 - "Celular.tsx"
Cohesion: 0.09
Nodes (40): lockOrientation(), Ajustes(), Girar(), Grabando(), Inicio(), Miniatura(), Mode, MODES (+32 more)

### Community 122 - "panel.ts"
Cohesion: 0.10
Nodes (19): PiezaWeb, 2026-12-20 (noche) · Las técnicas de guitarra se ven en 3D, AcordeGuitarra, Tecnica, conTecnicas(), NotaCuerda, acordeEn(), Caja (+11 more)

### Community 123 - "InicioPantalla.kt"
Cohesion: 0.05
Nodes (6): Campo(), nombreDe(), Interruptor(), PuntoRec(), C3, Tipos

### Community 124 - "Celular.tsx"
Cohesion: 0.10
Nodes (39): cargarNube(), CuentaPanel(), Cuenta, useCuenta, conMediosLocales(), entrarConCodigo(), fechaDe(), fila() (+31 more)

### Community 125 - "NoteEvent"
Cohesion: 0.07
Nodes (35): PracticeState, rebuild(), ADR-0012, ADR-017 · Tutorial: modo espera, mano que se practica y pedal grande, Hand, NoteEvent, RawTrack, chordOptions() (+27 more)

### Community 126 - "Conversiones"
Cohesion: 0.15
Nodes (3): Conversiones, Terminada, TrabajoConversion

### Community 127 - "demos-midi.mjs"
Cohesion: 0.09
Nodes (20): acordes, bajo, casaAcordes, casaBajo, casaBateria, casaGuitarra, casaPlan, casaRaiz (+12 more)

### Community 128 - "main.ts"
Cohesion: 0.12
Nodes (11): cuadro(), paraVideo(), aRedondas(), CursorOsmd, FinesDeRenglon, leerRecorrido(), LineaDeLectura, posicionEn() (+3 more)

### Community 129 - "transcribeStore.ts"
Cohesion: 0.11
Nodes (23): onMenuAction(), conInstrumento(), ConvertAudioButton(), EstadoMic(), FilaConversion(), LevelMeter(), MODELS, TranscribeStatus() (+15 more)

### Community 131 - "hornear.py"
Cohesion: 0.11
Nodes (5): ajustar(), leer(), matriz(), recorrer(), grupos()

### Community 132 - "CopiarModelos"
Cohesion: 0.10
Nodes (7): CopiarModelos, compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 133 - "piano.mjs"
Cohesion: 0.18
Nodes (8): CAPAS, cola, convertir(), ejecutar, NOMBRES, paralelos, TECLAS, trabajos

### Community 134 - "guitarra3d/escena.ts"
Cohesion: 0.08
Nodes (43): BUG-012 · Las cuerdas de la guitarra 3D iban al revés, leerRecorridos(), ordenarRecorridos(), puntoCuerda(), radioCuerda(), Recorridos, delModelo, recorridos (+35 more)

### Community 135 - "Impromptu"
Cohesion: 0.11
Nodes (8): Banco, Impromptu, Instrumento, Bajo, Bateria, Guitarra, Piano, Paquetes

### Community 139 - "web/vite.config.ts"
Cohesion: 0.12
Nodes (17): devDependencies, @types/node@catalog:, @types/react@catalog:, @types/react-dom@catalog:, typescript@catalog:, vite@catalog:, vite-plugin-pwa@catalog:, @vitejs/plugin-react@catalog: (+9 more)

### Community 140 - "Nube.kt"
Cohesion: 0.13
Nodes (8): Local, Nube, Plan, planear(), Remota, resumir(), TakeJson, NubeTest

### Community 141 - ".convertirOtro"
Cohesion: 0.12
Nodes (4): Decodificar, Pcm, Fft, Separador

### Community 148 - "Lo que queda (resumen al 2026-11-17)"
Cohesion: 0.22
Nodes (8): App de Android NATIVA (decidido por Jacobo, 2026-11-17; construida el 2026-11-18, ADR-019, sin verificar en un celular), Decisiones de Jacobo abiertas, Lo que queda (resumen al 2026-11-17), Para que pruebe Jacobo, Para subir a Hugging Face (P15 y P21), Pedidos de Jacobo después de probar las apps (2026-11-17), PENDIENTES — decisiones e insumos de Jacobo, Por construir

### Community 149 - "musicxml.ts"
Cohesion: 0.25
Nodes (14): spell(), ALTERADAS, bateriaXml(), documento(), esc(), Escritura, guitarraXml(), metronomo() (+6 more)

### Community 152 - "render/package.json"
Cohesion: 0.10
Nodes (23): dependencies, @impromptu/core@workspace:*, pixi.js@catalog:, three@0.187.0, description, devDependencies, @types/three@0.187.0, typescript@catalog: (+15 more)

### Community 155 - "web/package.json"
Cohesion: 0.20
Nodes (9): @impromptu/audio@workspace:*, opensheetmusicdisplay@2.2.1, description, @impromptu/audio, opensheetmusicdisplay, name, private, type (+1 more)

### Community 156 - "Error: Impromptu se cierra en la cola de conversiones (índice -1)"
Cohesion: 0.40
Nodes (4): Arreglo sugerido, Causa (probable), El error, Error: Impromptu se cierra en la cola de conversiones (índice -1)

### Community 158 - "PiezasViejasTest.kt"
Cohesion: 0.40
Nodes (3): leerPiezas(), PiezasViejasTest, 2026-12-20 · Compilar 0.2.0 y comprobar que no se pierdan las grabaciones del celular

### Community 160 - "scene.ts"
Cohesion: 0.11
Nodes (19): 2026-11-17 · Fase 7 · Tutoriales y práctica, VisualProject, pedalValueAt(), BASE_LOOKAHEAD, Direction, forEachNoteIn(), FrameLayout, frameLayout() (+11 more)

### Community 161 - "MuestrasTest.kt"
Cohesion: 0.26
Nodes (6): Capa, Manifiesto, Muestras, Zona, MuestrasTest, 2026-11-19 · Pedido 25: sonidos grabados de guitarra, bajo y batería

### Community 163 - "export/package.json"
Cohesion: 0.11
Nodes (22): dependencies, @impromptu/audio@workspace:*, @impromptu/core@workspace:*, @impromptu/render@workspace:*, mediabunny@catalog:, description, devDependencies, typescript@catalog: (+14 more)

### Community 164 - "core/src/index.ts"
Cohesion: 0.10
Nodes (31): ADR-003 · Modelo de datos con mano, dedo, pedal e instrumento desde el inicio, pedalDownRanges(), rangeAt(), resolveVoices(), beatAt(), tempoAt(), MediaRef, PedalEvent (+23 more)

### Community 166 - "ActualizadorTest.kt"
Cohesion: 0.24
Nodes (3): esMasNueva(), ActualizadorTest, 2026-12-20 · Release v0.2.0 en GitHub, actualizador, piano solo cuando se usa y cámara de guitarra tipo Whammy

### Community 167 - "polvo.ts"
Cohesion: 0.19
Nodes (14): caminoHilo(), Grano, OpcionesPolvo, Polvo, base, granos(), nota, VIDA_POLVO (+6 more)

### Community 168 - "ExportDialog.tsx"
Cohesion: 0.18
Nodes (10): ASPECTS, PHASES, RATES, RESOLUTIONS, State, ExportPreview(), PROPORCION, opcionesVideo3D() (+2 more)

### Community 169 - "Salamander"
Cohesion: 0.20
Nodes (4): Salamander, Avance, Ia, Sonido

### Community 170 - "Etapa"
Cohesion: 0.15
Nodes (11): Etapa, Armando, Descargando, Escuchando, Esperando, Leyendo, Preparando, Separando (+3 more)

### Community 171 - "notation/src/index.ts"
Cohesion: 0.08
Nodes (43): 2026-11-18 (tarde) · Pedidos de Jacobo tras probar la app, ADR-011 · Líneas de compás y pulso en el visualizador, beatGrid(), Seleccion, partitura(), toma(), correlation(), estimateKey() (+35 more)

### Community 174 - "muestras.mjs"
Cohesion: 0.26
Nodes (11): BATERIA, bateria(), CAPAS_BATERIA, convertir(), cuerdas(), DESTINO, leerSfz(), nombreNota() (+3 more)

### Community 175 - ".asignar"
Cohesion: 0.21
Nodes (6): Bateria, Forma, Guitarra, Pieza, Posicion, InstrumentosTest

### Community 177 - "DetectorBateria"
Cohesion: 0.42
Nodes (3): Bandas, DetectorBateria, Golpe

### Community 178 - "maestro.ts"
Cohesion: 0.33
Nodes (5): cadenaMaestra(), curvaTope(), RANGO_TOPE, redondearPico(), VOLUMEN_EXTRA

### Community 181 - "Pieza"
Cohesion: 0.11
Nodes (10): Origen, Audio, Microfono, Midi, Teclado, Pieza, Borrada, Cambio (+2 more)

### Community 184 - "rasgueos3d.ts"
Cohesion: 0.36
Nodes (5): destacado(), golpeActual(), marcarRepetidos(), Am, C

### Community 188 - "Estado"
Cohesion: 0.50
Nodes (4): Estado, Codigo, Dentro, Fuera

### Community 195 - "Exportador.kt"
Cohesion: 0.10
Nodes (5): BancoGrabado, Limitador, Exportador, Paquete, SuperficieGl

### Community 200 - "bateria.ts"
Cohesion: 0.39
Nodes (7): Bandas, bandas(), caida(), detectarBateria(), fft(), Golpe, golpesEnBanda()

### Community 203 - "plan.ts"
Cohesion: 0.38
Nodes (5): comparar(), Local, Plan, planear(), Remota

### Community 204 - "AvanceSuave"
Cohesion: 0.23
Nodes (6): Conversion, AvanceSuave, EtapaDeEspera, fraseDeEspera(), FRASES, textoRestante()

### Community 205 - "suave"
Cohesion: 0.21
Nodes (9): trazarCinta(), posicionNota(), desplazamientoBend(), nombreTecnica(), suave(), focoEn(), nota(), ZonaCamara (+1 more)

### Community 206 - "main.ts"
Cohesion: 0.08
Nodes (29): aplicar(), aTake(), baseMs, compasActual, dibujar(), elegir(), enVivo(), futuro (+21 more)

### Community 208 - "transkun/transcribe.ts"
Cohesion: 0.29
Nodes (7): PEDAL_OF, toRate(), transcribeTranskun(), TRANSKUN_RATE, TranskunStage, TranskunMessage, TranskunRequest

### Community 212 - "src/worker.ts"
Cohesion: 0.43
Nodes (5): post(), prepare(), run(), WorkerMessage, WorkerRequest

### Community 214 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, compile, dev, dist, electron:get, typecheck

### Community 216 - "presencia.ts"
Cohesion: 0.53
Nodes (4): APAGA, NotaPresente, presencia(), QUEDA

## Knowledge Gaps
- **83 isolated node(s):** `ADR-0018`, `./tsconfig.json`, `../../tsconfig.base.json`, `Presentacion`, `Partitura` (+78 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1235 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **67 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Lo que dijo Jacobo al probar la app nativa (2026-11-18)` connect `colores.ts` to `main.ts`, `SeparadorTest`, `EstiloNota`, `Nube.kt`, `Lo que queda (resumen al 2026-11-17)`, `Nota`, `panel.ts`, `PiezasViejasTest.kt`?**
  _High betweenness centrality (0.307) - this node is a cross-community bridge._
- **What connects `ADR-0018`, `./tsconfig.json`, `../../tsconfig.base.json` to the rest of the system?**
  _83 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ui/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07450980392156863 - nodes in this community are weakly interconnected._
- **Why does `NubeTest` connect `Nube.kt` to `Plantilla`, `colores.ts`, `Pieza`, `Nota`, `Teclado.kt`?**
  _High betweenness centrality (0.248) - this node is a cross-community bridge._
- **Should `studio/live.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05473684210526316 - nodes in this community are weakly interconnected._
- **Why does `Pieza` connect `Pieza` to `Exportador.kt`, `Motor.kt`, `ExportarPantalla.kt`, `PiezaPantalla.kt`, `EstiloNota`, `InicioPantalla.kt`, `Nube.kt`, `Nota`, `Secuencia`, `PiezasViejasTest.kt`, `Comun.kt`, `Teclado.kt`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._