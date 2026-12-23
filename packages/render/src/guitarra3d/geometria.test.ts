import { describe, expect, it } from 'vitest';
import {
  ESCALA,
  GRUESO_CEJUELA,
  anchoEn,
  centroTraste,
  cuerdaZ,
  posicionNota,
  trasteX,
} from './geometria';

describe('medidas de la guitarra 3D (pedido 63)', () => {
  it('el traste 12 queda a la mitad de la cuerda', () => {
    expect(trasteX(12)).toBeCloseTo(ESCALA / 2, 6);
    expect(trasteX(0)).toBe(0);
  });

  it('los trastes se juntan hacia el cuerpo', () => {
    const anchoTraste = (f: number) => trasteX(f) - trasteX(f - 1);
    expect(anchoTraste(1)).toBeGreaterThan(anchoTraste(12));
    expect(anchoTraste(12)).toBeGreaterThan(anchoTraste(20));
  });

  it('se pisa dentro del traste, antes del alambre', () => {
    for (const f of [1, 5, 12, 19]) {
      expect(centroTraste(f)).toBeGreaterThan(trasteX(f - 1));
      expect(centroTraste(f)).toBeLessThan(trasteX(f));
    }
  });

  it('la cuerda al aire cae sobre la cejuela, no en el clavijero', () => {
    expect(centroTraste(0)).toBeLessThanOrEqual(0);
    expect(centroTraste(0)).toBeGreaterThanOrEqual(-GRUESO_CEJUELA);
  });

  it('las cuerdas caben en el diapasón y la 1 va del lado negativo (guitarra de diestro)', () => {
    for (const x of [0, 0.2, 0.45]) {
      const mitad = anchoEn(x) / 2;
      expect(cuerdaZ(1, 6, x)).toBeLessThan(0);
      expect(cuerdaZ(1, 6, x)).toBeGreaterThan(-mitad);
      expect(cuerdaZ(6, 6, x)).toBeLessThan(mitad);
      expect(cuerdaZ(1, 4, x)).toBeCloseTo(-cuerdaZ(4, 4, x), 9);
    }
  });

  it('la posición de una nota usa su traste y su cuerda', () => {
    const p = posicionNota(2, 7, 6);
    expect(p.x).toBeCloseTo(centroTraste(7), 9);
    expect(p.z).toBeCloseTo(cuerdaZ(2, 6, p.x), 9);
  });
});
