import { describe, expect, it } from 'vitest';
import { APAGA, presencia, QUEDA } from './presencia';

describe('presencia', () => {
  const suelta = { start: 1, end: 4, traste: 1, fija: false };

  it('una nota larga se va pronto aunque siga sonando', () => {
    expect(presencia(suelta, 1)).toBe(1);
    expect(presencia(suelta, 1 + QUEDA)).toBe(1);
    expect(presencia(suelta, 1 + QUEDA + APAGA)).toBeCloseTo(0);
  });

  it('las técnicas y los acordes se quedan mientras suenan', () => {
    expect(presencia({ ...suelta, fija: true }, 3.9)).toBe(1);
    expect(presencia({ ...suelta, fija: true }, 4 + APAGA)).toBeCloseTo(0);
  });

  it('0 1 0 rápido: nunca hay dos fichas de la misma cuerda a la vez', () => {
    const paso = 0.1;
    const notas = [0, 1, 0].map((traste, i) => ({
      start: i * paso,
      end: i * paso + 0.5,
      traste,
      fija: true,
      ...(i < 2 ? { siguiente: { start: (i + 1) * paso, traste: i === 0 ? 1 : 0 } } : {}),
    }));
    for (let t = 0; t < 0.5; t += 0.005) {
      const vistas = notas.filter((n) => n.start <= t && presencia(n, t) > 0);
      expect(vistas.length).toBeLessThanOrEqual(1);
    }
    expect(presencia(notas[2]!, 0.25)).toBe(1);
  });

  it('repetir el mismo traste o deslizarse no parpadea', () => {
    const n = { ...suelta, fija: true, siguiente: { start: 2, traste: 1 } };
    expect(presencia(n, 1.99)).toBe(1);
    expect(presencia({ ...n, desliza: true, siguiente: { start: 2, traste: 5 } }, 1.99)).toBe(1);
  });
});
