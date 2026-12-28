import type { NoteEvent } from '@impromptu/core';

/** Lo que tarda en abrirse un rasgueo (s): entre una cuerda y la siguiente, y en total. */
const RASGUEO_PASO = 0.03;
const RASGUEO_TOTAL = 0.09;

/**
 * Momento en que se escribe cada nota (`notes` en orden): las de un mismo acorde desgranado van
 * juntas, en su promedio, para que no se partan en dos figuras.
 */
export function inicioDeAcorde(notes: readonly NoteEvent[]): number[] {
  const out: number[] = [];
  let i = 0;
  while (i < notes.length) {
    const vistas = new Set<number>();
    const voz = (n: NoteEvent) => (n.string !== undefined ? -n.string : n.pitch);
    let j = i;
    let suma = 0;
    while (
      j < notes.length &&
      !vistas.has(voz(notes[j]!)) &&
      (j === i ||
        (notes[j]!.start - notes[j - 1]!.start <= RASGUEO_PASO &&
          notes[j]!.start - notes[i]!.start <= RASGUEO_TOTAL))
    ) {
      vistas.add(voz(notes[j]!));
      suma += notes[j]!.start;
      j++;
    }
    for (let k = i; k < j; k++) out.push(suma / (j - i));
    i = j;
  }
  return out;
}
