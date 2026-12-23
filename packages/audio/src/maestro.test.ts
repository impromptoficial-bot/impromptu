import { describe, expect, it } from 'vitest';
import { RANGO_TOPE, redondearPico } from './maestro';

describe('tope final de la cadena maestra', () => {
  it('no toca el sonido normal', () => {
    for (const x of [0, 0.1, -0.5, 0.8, -0.8]) expect(redondearPico(x)).toBe(x);
  });

  it('nunca pasa del máximo ni baja al subir la entrada', () => {
    let antes = 0;
    for (let x = 0; x <= RANGO_TOPE; x += 0.01) {
      const y = redondearPico(x);
      expect(y).toBeLessThanOrEqual(0.96);
      expect(y).toBeGreaterThanOrEqual(antes);
      expect(redondearPico(-x)).toBeCloseTo(-y, 10);
      antes = y;
    }
  });
});
