import { describe, expect, it } from 'vitest';
import type { NoteEvent } from '@impromptu/core';
import { Polvo, VIDA_POLVO, caminoHilo } from './polvo';
import type { Grano, OpcionesPolvo } from './polvo';

const nota = { id: 'n1', pitch: 60, start: 2, end: 3, velocity: 100 } as NoteEvent;
const base: OpcionesPolvo = {
  cantidad: 1,
  altura: 1,
  remolino: 1,
  x: 500,
  y: 800,
  ancho: 30,
  escala: 1,
};
const granos = (t: number, extra: Partial<OpcionesPolvo> = {}, p = new Polvo()): Grano[] => {
  const salida: Grano[] = [];
  p.nota(nota, t, { ...base, ...extra }, salida);
  return salida;
};

describe('polvo de luz', () => {
  it('no sale antes de la nota y se apaga del todo después', () => {
    expect(granos(1.99)).toHaveLength(0);
    expect(granos(2.3).length).toBeGreaterThan(20);
    expect(granos(2 + 0.5 + VIDA_POLVO)).toHaveLength(0);
  });

  it('el mismo instante da siempre el mismo dibujo, también tras rebobinar', () => {
    const p = new Polvo();
    const a = granos(2.6, {}, p);
    granos(3.1, {}, p);
    expect(granos(2.6, {}, p)).toEqual(a);
    expect(granos(2.6)).toEqual(a);
  });

  it('sube desde la tecla, y más con más altura', () => {
    const alto = (altura: number) => Math.max(...granos(3, { altura }).map((g) => 800 - g.y));
    expect(alto(1)).toBeGreaterThan(100);
    expect(alto(2)).toBeGreaterThan(alto(1) * 1.4);
  });

  it('sin remolino sube casi derecho; con remolino se enreda', () => {
    const vueltas = (remolino: number) => {
      const c = caminoHilo(7, 1, remolino);
      let suma = 0;
      for (let i = 4; i < c.length; i += 2) suma += Math.abs(c[i]! - 2 * c[i - 2]! + c[i - 4]!);
      return suma;
    };
    expect(vueltas(1.5)).toBeGreaterThan(vueltas(0) + 10);
  });

  it('con muchas notas a la vez cada una levanta menos, pero siempre algo', () => {
    const todo = granos(2.3).length;
    const poco = granos(2.3, { reparto: 0.1 }).length;
    expect(poco).toBeLessThan(todo * 0.2);
    expect(poco).toBeGreaterThan(0);
  });

  it('con cantidad 0 no hay polvo', () => {
    expect(granos(2.3, { cantidad: 0 })).toHaveLength(0);
  });
});
