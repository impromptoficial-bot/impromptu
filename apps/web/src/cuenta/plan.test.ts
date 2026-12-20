import { describe, expect, it } from 'vitest';
import { planear } from './plan';

const T1 = '2026-12-01T10:00:00.000Z';
const T2 = '2026-12-02T10:00:00.000Z';

describe('plan de sincronización', () => {
  it('la primera vez sube todo lo local y baja lo que solo está en la nube', () => {
    const p = planear(
      [
        { id: 'a', actualizado: T1 },
        { id: 'b', actualizado: T1 },
      ],
      [{ id: 'c', actualizado: T1, borrado: false }],
      new Set(),
    );
    expect(p).toEqual({ subir: ['a', 'b'], bajar: ['c'], quitarLocal: [] });
  });

  it('gana la versión más reciente y deja quietas las iguales', () => {
    const p = planear(
      [
        { id: 'a', actualizado: T2 },
        { id: 'b', actualizado: T1 },
        { id: 'c', actualizado: T1 },
      ],
      [
        { id: 'a', actualizado: T1, borrado: false },
        { id: 'b', actualizado: T2, borrado: false },
        { id: 'c', actualizado: '2026-12-01T10:00:00+00:00', borrado: false },
      ],
      new Set(['a', 'b', 'c']),
    );
    expect(p).toEqual({ subir: ['a'], bajar: ['b'], quitarLocal: [] });
  });

  it('nunca borra una pieza que este equipo no había sincronizado', () => {
    const p = planear(
      [{ id: 'a', actualizado: T1 }],
      [{ id: 'a', actualizado: T2, borrado: true }],
      new Set(),
    );
    expect(p).toEqual({ subir: ['a'], bajar: [], quitarLocal: [] });
  });

  it('quita la pieza borrada en otro equipo si aquí no cambió después', () => {
    const p = planear(
      [{ id: 'a', actualizado: T1 }],
      [{ id: 'a', actualizado: T2, borrado: true }],
      new Set(['a']),
    );
    expect(p.quitarLocal).toEqual(['a']);
  });

  it('si se editó aquí después del borrado, la vuelve a subir', () => {
    const p = planear(
      [{ id: 'a', actualizado: T2 }],
      [{ id: 'a', actualizado: T1, borrado: true }],
      new Set(['a']),
    );
    expect(p).toEqual({ subir: ['a'], bajar: [], quitarLocal: [] });
  });

  it('no baja las borradas que no están aquí', () => {
    const p = planear([], [{ id: 'x', actualizado: T1, borrado: true }], new Set());
    expect(p.bajar).toEqual([]);
  });
});
