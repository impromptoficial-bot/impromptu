import { describe, expect, it } from 'vitest';
import { destacado, golpeActual, marcarRepetidos } from './rasgueos3d';

const forma = (...trastes: [number, number][]) =>
  trastes.map(([cuerda, traste]) => ({ cuerda, traste }));
const Am = forma([5, 0], [4, 2], [3, 2], [2, 1], [1, 0]);
const C = forma([5, 3], [4, 2], [3, 0], [2, 1], [1, 0]);

describe('rasgueos en la guitarra 3D', () => {
  const golpes = marcarRepetidos([
    { time: 0, dir: 'abajo', notas: Am },
    { time: 0.5, dir: 'arriba', notas: Am.slice(2) },
    { time: 1, dir: 'abajo', notas: Am },
    { time: 1.5, dir: 'abajo', notas: C },
    { time: 9, dir: 'abajo', notas: C },
  ]);

  it('repite el acorde aunque el golpe hacia arriba toque menos cuerdas', () => {
    expect(golpes.map((g) => g.repite)).toEqual([false, true, true, false, false]);
  });

  it('muestra entero el que suena y el siguiente solo si cambia de acorde', () => {
    const vistos = (t: number) => {
      const actual = golpeActual(golpes, t);
      return golpes.flatMap((_, i) => (destacado(golpes, i, actual) ? [i] : []));
    };
    expect(vistos(-1)).toEqual([0]);
    expect(vistos(0.1)).toEqual([0]);
    expect(vistos(1.1)).toEqual([2, 3]);
    expect(vistos(20)).toEqual([4]);
  });
});
