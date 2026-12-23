import { describe, expect, it } from 'vitest';
import { Ritmo } from './ritmo';

function tocar(r: Ritmo, ms: number, cuadros: number, desde = 0): boolean {
  let s = true;
  for (let i = 1; i <= cuadros; i++) s = r.suavizado(desde + i / 60, desde * 1000 + i * ms);
  return s;
}

describe('calidad según el equipo', () => {
  it('un equipo fluido conserva el suavizado', () => {
    expect(tocar(new Ritmo(), 16.7, 300)).toBe(true);
  });
  it('uno lento lo suelta al sonar y lo recupera en pausa', () => {
    const r = new Ritmo();
    expect(tocar(r, 29, 100)).toBe(false);
    expect(r.suavizado(100 / 60, 5000)).toBe(true);
    expect(r.suavizado(101 / 60, 5029)).toBe(false);
  });
  it('un salto suelto (cambiar de pestaña) no cuenta como lentitud', () => {
    const r = new Ritmo();
    tocar(r, 16.7, 20);
    r.suavizado(1, 90000);
    expect(tocar(r, 16.7, 60, 100)).toBe(true);
  });
  it('un equipo sin gráfica lo suelta enseguida, también en pausa', () => {
    const r = new Ritmo();
    expect(tocar(r, 900, 4)).toBe(false);
    expect(r.suavizado(4 / 60, 4500)).toBe(false);
  });
});
