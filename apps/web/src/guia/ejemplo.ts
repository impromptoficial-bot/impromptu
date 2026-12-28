import {
  createNoteEvent,
  createTake,
  createTrack,
  fitKeyboardRange,
  type Instrument,
  type NoteEvent,
  type PedalEvent,
} from '@impromptu/core';
import { DEMO_PIECES, openLocalPiece } from '../studio/sources';
import type { OpenedTake } from '../studio/sources';

/** Con qué pieza de prueba se muestra cada instrumento en la guía. */
const DEMO: Partial<Record<Instrument, string>> = {
  guitar: 'guitarra-la-casa-del-sol-naciente.mid',
  bass: 'bajo-rock.mid',
  ukulele: 'ukelele-oh-susanna.mid',
  drums: 'bateria-rock.mid',
};

/** La melodía de la Oda a la alegría (Beethoven, dominio público): nota y negras que dura. */
const MELODIA: readonly (readonly [number, number])[] = [
  ...([64, 64, 65, 67, 67, 65, 64, 62, 60, 60, 62, 64] as const).map((n) => [n, 1] as const),
  [64, 1.5],
  [62, 0.5],
  [62, 2],
  ...([64, 64, 65, 67, 67, 65, 64, 62, 60, 60, 62, 64] as const).map((n) => [n, 1] as const),
  [62, 1.5],
  [60, 0.5],
  [60, 2],
];
/** Un acorde por compás en la mano izquierda. */
const BAJO = [
  [48, 52, 55],
  [43, 47, 53],
  [48, 52, 55],
  [43, 47, 53],
  [48, 52, 55],
  [43, 47, 53],
  [48, 52, 55],
  [48, 52, 55],
] as const;

/** Pieza corta de piano para probar la app sin tener un MIDI a mano: dos manos y pedal. */
export function odaALaAlegria(): OpenedTake {
  const bpm = 100;
  const negra = 60 / bpm;
  const inicio = 0;
  const notes: NoteEvent[] = [];
  let t = inicio;
  for (const [pitch, dura] of MELODIA) {
    const end = t + dura * negra * 0.95;
    notes.push(createNoteEvent({ pitch, start: t, end, velocity: 88, origin: 'edit' }));
    t += dura * negra;
  }
  const pedals: PedalEvent[] = [];
  BAJO.forEach((acorde, i) => {
    const start = inicio + i * 4 * negra;
    for (const pitch of acorde)
      notes.push(
        createNoteEvent({ pitch, start, end: start + 3.8 * negra, velocity: 62, origin: 'edit' }),
      );
    pedals.push({ kind: 'sustain', time: start + 0.08, value: 127 });
    pedals.push({ kind: 'sustain', time: start + 3.85 * negra, value: 0 });
  });
  return {
    take: createTake({
      title: 'Oda a la alegría',
      tracks: [createTrack({ notes, pedals })],
      tempoMap: [{ time: 0, bpm }],
      timeSignature: [4, 4],
      keyboardRange: fitKeyboardRange(notes.map((n) => n.pitch)),
    }),
    notices: [],
  };
}

/** La pieza de ejemplo del instrumento elegido. */
export async function abrirEjemplo(instrumento: Instrument): Promise<OpenedTake> {
  const archivo = DEMO[instrumento];
  const demo = archivo && DEMO_PIECES.find((p) => p.path.endsWith(`/${archivo}`));
  return demo ? openLocalPiece(demo.path) : odaALaAlegria();
}
