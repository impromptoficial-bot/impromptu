import { describe, expect, it } from 'vitest';
import { desplazamientoBend, nombreTecnica, suave } from './tecnicas3d';

describe('técnicas en 3D', () => {
  it('el bend se nombra en tonos, como lo dice un guitarrista', () => {
    expect(nombreTecnica({ tecnica: 'bend', bend: 1 })).toBe('bend ½');
    expect(nombreTecnica({ tecnica: 'bend', bend: 2 })).toBe('bend 1');
    expect(nombreTecnica({ tecnica: 'bend', bend: 3 })).toBe('bend 1½');
    expect(nombreTecnica({ tecnica: 'bend' })).toBe('bend 1');
  });

  it('cada técnica tiene su nombre y una nota sin técnica no lleva nada', () => {
    expect(nombreTecnica({ tecnica: 'slide-arriba' })).toBe('slide');
    expect(nombreTecnica({ tecnica: 'slide-abajo' })).toBe('slide');
    expect(nombreTecnica({ tecnica: 'hammer' })).toBe('hammer');
    expect(nombreTecnica({ tecnica: 'pull' })).toBe('pull');
    expect(nombreTecnica({ tecnica: 'tap' })).toBe('tap');
    expect(nombreTecnica({})).toBe('');
  });

  it('el bend corre la cuerda unos milímetros por semitono, con límites', () => {
    expect(desplazamientoBend(2)).toBeCloseTo(0.007);
    expect(desplazamientoBend(0.1)).toBeCloseTo(0.00175);
    expect(desplazamientoBend(9)).toBeCloseTo(0.0105);
  });

  it('la transición suave empieza y termina quieta', () => {
    expect(suave(0)).toBe(0);
    expect(suave(1)).toBe(1);
    expect(suave(0.5)).toBe(0.5);
  });
});
