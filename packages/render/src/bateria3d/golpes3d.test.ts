import { describe, expect, it } from 'vitest';
import { Vector3 } from 'three';
import {
  LARGO_BAQUETA,
  apertura,
  destello,
  haciaLaMano,
  maza,
  mecer,
  moverBaqueta,
} from './golpes3d';
import type { Golpe3D, LugarGolpe } from './golpes3d';

const hombro = new Vector3(0.16, 0.95, 0.85);
const lugares: Record<string, LugarGolpe> = Object.fromEntries(
  Object.entries({
    caja: new Vector3(-0.28, 0.62, 0.22),
    ride: new Vector3(0.66, 1, -0.3),
  }).map(([id, punto]) => [id, { punto, haciaMi: haciaLaMano(punto, hombro) }]),
);
const golpe = (t: number, pieza = 'caja', extra: Partial<Golpe3D> = {}): Golpe3D => ({
  t,
  pieza,
  fuerza: 0.8,
  ...extra,
});
const baqueta = (g: Golpe3D[], t: number) => moverBaqueta(g, t, (p) => lugares[p]!, lugares.caja!);

describe('batería 3D: movimiento', () => {
  it('la punta pega en su pieza justo en el golpe y se levanta entre golpes', () => {
    const g = [golpe(1), golpe(1.4, 'ride'), golpe(4)];
    expect(baqueta(g, 1).punta.distanceTo(lugares.caja!.punto)).toBeLessThan(0.002);
    expect(baqueta(g, 1.4).punta.distanceTo(lugares.ride!.punto)).toBeLessThan(0.002);
    expect(baqueta(g, 4).punta.distanceTo(lugares.caja!.punto)).toBeLessThan(0.002);
    expect(baqueta(g, 3).punta.y).toBeGreaterThan(lugares.caja!.punto.y + 0.1);
  });

  it('la baqueta mide siempre lo mismo y no da saltos', () => {
    const g = [golpe(1), golpe(1.12), golpe(1.5, 'ride'), golpe(5), golpe(5.2, 'ride')];
    let antes = baqueta(g, 0).punta;
    for (let t = 0; t < 7; t += 1 / 120) {
      const p = baqueta(g, t);
      expect(p.punta.distanceTo(p.mano)).toBeCloseTo(LARGO_BAQUETA, 5);
      expect(p.punta.distanceTo(antes)).toBeLessThan(0.16);
      antes = p.punta;
    }
  });

  it('nunca atraviesa la pieza que toca', () => {
    const g = Array.from({ length: 16 }, (_, i) => golpe(i * 0.125));
    for (let t = 0; t < 1.9; t += 0.01)
      expect(baqueta(g, t).punta.y).toBeGreaterThan(lugares.caja!.punto.y - 0.002);
  });

  it('el parche destella al golpe y se apaga', () => {
    expect(destello([golpe(1)], 0.9)).toBe(0);
    expect(destello([golpe(1)], 1)).toBeGreaterThan(0.8);
    expect(destello([golpe(1)], 1.5)).toBe(0);
  });

  it('el platillo se mece y se calma', () => {
    const g = [golpe(1, 'ride')];
    const pico = (a: number, b: number) => {
      let m = 0;
      for (let t = a; t < b; t += 0.01) m = Math.max(m, Math.abs(mecer(g, t, 0.2)));
      return m;
    };
    expect(pico(1, 1.5)).toBeGreaterThan(0.1);
    expect(pico(3, 3.5)).toBeLessThan(0.01);
  });

  it('el hi-hat abre con el golpe abierto y cierra con el siguiente', () => {
    const g = [golpe(1, 'hihat'), golpe(2, 'hihat', { abierto: true }), golpe(2.4, 'hihat')];
    expect(apertura(g, 1.5)).toBe(0);
    expect(apertura(g, 2.1)).toBe(1);
    expect(apertura(g, 2.4)).toBe(0);
  });

  it('la maza toca el parche en el golpe y vuelve', () => {
    expect(maza([golpe(1, 'bombo')], 1)).toBeCloseTo(0);
    expect(maza([golpe(1, 'bombo')], 1.5)).toBe(1);
  });
});
