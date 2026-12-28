import { describe, expect, it } from 'vitest';
import type { Instrument } from '@impromptu/core';
import { odaALaAlegria } from './ejemplo';
import { lugarTarjeta } from './lugar';
import { pasosDe } from './pasos';

const pantalla = { width: 1280, height: 720 };
const tarjeta = { width: 340, height: 200 };
const seTapan = (
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number },
) =>
  b.x < a.x + a.width &&
  b.x + tarjeta.width > a.x &&
  b.y < a.y + a.height &&
  b.y + tarjeta.height > a.y;

describe('guía del estudio', () => {
  it('la tarjeta no tapa lo que señala y nunca se sale de la pantalla', () => {
    const marcas = [
      { x: 0, y: 60, width: 260, height: 560 }, // panel izquierdo
      { x: 1000, y: 60, width: 280, height: 560 }, // panel derecho
      { x: 1100, y: 10, width: 140, height: 40 }, // botón de arriba
      { x: 60, y: 660, width: 40, height: 40 }, // botón de abajo
    ];
    for (const m of marcas) {
      const l = lugarTarjeta(m, tarjeta, pantalla);
      expect(seTapan(m, l)).toBe(false);
      expect(l.x).toBeGreaterThanOrEqual(0);
      expect(l.y).toBeGreaterThanOrEqual(0);
      expect(l.x + tarjeta.width).toBeLessThanOrEqual(pantalla.width);
      expect(l.y + tarjeta.height).toBeLessThanOrEqual(pantalla.height);
    }
  });

  it('solo el piano habla de manos, dedos y pedales', () => {
    const texto = (i: Instrument) =>
      pasosDe(i)
        .map((p) => p.texto)
        .join(' ');
    expect(texto('piano')).toMatch(/dedo/);
    for (const i of ['guitar', 'bass', 'ukulele', 'drums'] as const)
      expect(texto(i)).not.toMatch(/dedo|pedal|otra mano|la otra\b/);
    expect(texto('drums')).not.toMatch(/traste|cuerda/);
  });

  it('la pieza de ejemplo del piano dura ocho compases y trae las dos manos y el pedal', () => {
    const { take } = odaALaAlegria();
    const pista = take.tracks[0]!;
    // 8 compases de 4 negras a 100: 19,2 s.
    expect(take.duration).toBeGreaterThan(18.5);
    expect(take.duration).toBeLessThan(19.3);
    expect(pista.notes.some((n) => n.pitch < 56)).toBe(true);
    expect(pista.notes.some((n) => n.pitch > 60)).toBe(true);
    expect(pista.pedals.length).toBe(16);
  });
});
