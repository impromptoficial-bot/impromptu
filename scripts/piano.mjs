// Arma el piano "estudio" (pedido 69): el Salamander Grand Piano V3 ORIGINAL (Alexander Holm,
// CC-BY 3.0; 48 kHz / 24 bits, docs/LICENCIAS.md) en FLAC sin pérdida, con las 16 capas de
// fuerza y los ruidos de soltar la tecla. Reemplaza la copia en MP3 que se usaba hasta ahora.
//
// Origen: D:/.cache/muestras/salamander-v3/SalamanderGrandPianoV3_48khz24bit (FreePats,
// SalamanderGrandPianoV3+20161209_48khz24bit.tar.xz).
// Salida: D:/.cache/muestras/salida/piano-estudio/ (no va a git: se sube al espejo, P15/P21).
//   - <Nombre><octava>v<capa>.flac  (mismos nombres que packages/audio/src/salamander.ts)
//   - rel<1..88>.flac               (soltar la tecla; rel1 = La0)
//   - manifiesto.json
//
// Cada muestra se recorta al largo útil (las graves duran más), con fundido final, y se pasa a
// 44,1 kHz / 16 bits con soxr y dither triangular: calidad de CD sin la compresión del MP3.
//
// Uso: node scripts/piano.mjs   (necesita ffmpeg con libsoxr en el PATH)

import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const ejecutar = promisify(execFile);

const ORIGEN =
  process.env.SALAMANDER ??
  'D:/.cache/muestras/salamander-v3/SalamanderGrandPianoV3_48khz24bit/48khz24bit';
const DESTINO = process.env.PIANO_SALIDA ?? 'D:/.cache/muestras/salida/piano-estudio';

const NOMBRES = { 0: ['C', 'C'], 3: ['D#', 'Ds'], 6: ['F#', 'Fs'], 9: ['A', 'A'] };
const TECLAS = Array.from({ length: 30 }, (_, i) => 21 + i * 3);
const CAPAS = Array.from({ length: 16 }, (_, i) => i + 1);

/** Segundos útiles de cada muestra: lo que sigue ya es casi silencio. */
function largo(tecla) {
  if (tecla <= 40) return 16;
  if (tecla <= 60) return 12;
  if (tecla <= 80) return 8;
  return 5;
}

async function convertir(entrada, salida, segundos) {
  const fundido = Math.min(1.5, segundos / 4);
  await ejecutar('ffmpeg', [
    '-y',
    '-v',
    'error',
    '-i',
    entrada,
    '-t',
    String(segundos),
    '-af',
    `afade=t=out:st=${segundos - fundido}:d=${fundido},aresample=44100:resampler=soxr:precision=28:dither_method=triangular`,
    '-sample_fmt',
    's16',
    '-c:a',
    'flac',
    '-compression_level',
    '12',
    salida,
  ]);
}

fs.mkdirSync(DESTINO, { recursive: true });
const trabajos = [];
for (const tecla of TECLAS) {
  const [origen, destino] = NOMBRES[tecla % 12];
  const octava = Math.floor(tecla / 12) - 1;
  for (const capa of CAPAS) {
    trabajos.push({
      entrada: path.join(ORIGEN, `${origen}${octava}v${capa}.wav`),
      salida: path.join(DESTINO, `${destino}${octava}v${capa}.flac`),
      segundos: largo(tecla),
    });
  }
}
for (let n = 1; n <= 88; n++) {
  trabajos.push({
    entrada: path.join(ORIGEN, `rel${n}.wav`),
    salida: path.join(DESTINO, `rel${n}.flac`),
    segundos: 2,
  });
}

// Varios ffmpeg a la vez: cada uno usa un solo núcleo.
const paralelos = Math.max(1, Math.min(8, os.cpus().length - 1));
let hechos = 0;
const cola = trabajos.filter((t) => !fs.existsSync(t.salida));
hechos = trabajos.length - cola.length;
await Promise.all(
  Array.from({ length: paralelos }, async () => {
    for (let t = cola.shift(); t; t = cola.shift()) {
      await convertir(t.entrada, t.salida, t.segundos);
      hechos++;
      if (hechos % 50 === 0) console.log(`${hechos}/${trabajos.length}`);
    }
  }),
);

let bytes = 0;
for (const t of trabajos) bytes += fs.statSync(t.salida).size;
fs.writeFileSync(
  path.join(DESTINO, 'manifiesto.json'),
  JSON.stringify(
    {
      nombre: 'Salamander Grand Piano V3 (estudio)',
      autor: 'Alexander Holm',
      licencia: 'CC-BY 3.0',
      formato: 'flac',
      tasa: 44100,
      teclas: TECLAS,
      capas: CAPAS,
      soltar: true,
      bytes,
    },
    null,
    2,
  ) + '\n',
);
console.log(`Listo: ${trabajos.length} archivos, ${(bytes / 1e6).toFixed(1)} MB en ${DESTINO}`);
