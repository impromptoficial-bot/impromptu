import { describe, expect, it } from 'vitest';
import { PIEZAS_BATERIA } from '@impromptu/core';
import { KIT3D, pieza3d, puntoGolpe } from './kit';

describe('batería 3D: piezas', () => {
  it('están todas las piezas que se pueden tocar', () => {
    expect(KIT3D.map((p) => p.id).sort()).toEqual(PIEZAS_BATERIA.map((p) => p.id).sort());
  });

  it('va como para un diestro: hi-hat y crash a la izquierda, ride y piso a la derecha', () => {
    const x = (id: string) => pieza3d(id)!.centro.x;
    expect(x('hihat')).toBeLessThan(x('caja'));
    expect(x('caja')).toBeLessThan(x('tom-agudo'));
    expect(x('tom-agudo')).toBeLessThan(x('tom-medio'));
    expect(x('tom-medio')).toBeLessThan(x('tom-piso'));
    expect(x('crash')).toBeLessThan(0);
    expect(x('ride')).toBeGreaterThan(0.4);
  });

  it('ninguna pieza se mete dentro de otra', () => {
    const cuerpos = KIT3D.filter((p) => p.tipo === 'tambor' || p.tipo === 'platillo');
    for (const a of cuerpos)
      for (const b of cuerpos) {
        if (a === b) continue;
        const plano = Math.hypot(a.centro.x - b.centro.x, a.centro.z - b.centro.z);
        const alto = Math.abs(a.centro.y - b.centro.y);
        expect(plano > a.r + b.r || alto > 0.12, `${a.id} y ${b.id}`).toBe(true);
      }
  });

  it('cada golpe cae sobre su pieza', () => {
    for (const p of KIT3D)
      if (p.tipo !== 'bombo')
        expect(puntoGolpe(p).distanceTo(p.centro), p.id).toBeLessThan(p.r + 0.01);
  });
});
