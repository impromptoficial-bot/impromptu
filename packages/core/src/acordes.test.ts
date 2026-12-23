import { describe, expect, it } from 'vitest';
import { acordesDeGuitarra, nombrarAcorde } from './acordes';
import { AFINACIONES } from './guitar';
import type { NoteEvent } from './model';

const E = AFINACIONES.estandar;
/** "x02210" (de la 6.ª a la 1.ª) → notas; `paso` > 0 las arpegia. */
function tocar(forma: string, start: number, paso = 0): NoteEvent[] {
  return [...forma].flatMap((c, i) => {
    if (c === 'x') return [];
    const string = 6 - i;
    const fret = Number(c);
    const s = start + i * paso;
    return [
      {
        id: `${start}-${string}`,
        pitch: E[string - 1]! + fret,
        start: s,
        end: s + 0.4,
        velocity: 90,
        string,
        fret,
      } as NoteEvent,
    ];
  });
}

describe('nombrar acordes', () => {
  it.each([
    ['x02210', 'Am'],
    ['x32010', 'C'],
    ['xx0232', 'D'],
    ['133211', 'F'],
    ['022100', 'E'],
    ['020100', 'E7'],
    ['x02010', 'Am7'],
    ['xx0211', 'Dm7'],
    ['x22100', 'E/B'],
  ])('%s es %s', (forma, cifrado) => {
    expect(nombrarAcorde(tocar(forma, 0).map((n) => n.pitch))?.cifrado).toBe(cifrado);
  });

  it('dice el nombre en español', () => {
    expect(nombrarAcorde([57, 60, 64])?.nombre).toBe('La menor');
  });
});

describe('acordes de una parte de guitarra', () => {
  it('sigue los cambios al rasguear y une los golpes del mismo acorde', () => {
    const notas = [
      ...tocar('x02210', 0),
      ...tocar('xxx210', 0.5),
      ...tocar('x02210', 1),
      ...tocar('x32010', 1.5),
      ...tocar('133211', 2),
    ];
    const a = acordesDeGuitarra(notas, E);
    expect(a.map((x) => [x.start, x.cifrado])).toEqual([
      [0, 'Am'],
      [1.5, 'C'],
      [2, 'F'],
    ]);
    expect(a[0]!.forma).toEqual([0, 1, 2, 2, 0, null]);
  });

  it('reconoce arpegios y corta en el compás aunque ninguna cuerda choque todavía', () => {
    const beats = [0, 2, 4].map((time, i) => ({ time, bar: i + 1, beat: 1 }));
    const notas = [...tocar('xx0232', 0, 0.2), ...tocar('133211', 2, 0.2)];
    expect(acordesDeGuitarra(notas, E, beats).map((x) => [x.start, x.cifrado])).toEqual([
      [0.4, 'D'],
      [2, 'F'],
    ]);
  });

  it('una melodía no es un acorde', () => {
    const notas = [5, 7, 8, 12, 10].map((fret, i) => ({
      ...tocar('xxxxx0', i * 0.3)[0]!,
      id: String(i),
      fret,
      pitch: 64 + fret,
    }));
    expect(acordesDeGuitarra(notas, E)).toEqual([]);
  });
});
