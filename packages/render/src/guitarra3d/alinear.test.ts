import { describe, expect, it } from 'vitest';
import { alinear, ejesPrincipales } from './alinear';

/** Una guitarra de juguete hecha de puntos: mástil angosto, cuerpo ancho y perillas al frente. */
function guitarraDePuntos(girar: (p: [number, number, number]) => [number, number, number]) {
  const pts: number[] = [];
  const add = (x: number, y: number, z: number) => pts.push(...girar([x, y, z]));
  // Clavijero y mástil (0 a 0.6 m), 5 cm de ancho, 2 cm de grosor.
  for (let x = 0; x <= 0.6; x += 0.01)
    for (const z of [-0.025, 0, 0.025]) for (const y of [-0.01, 0.01]) add(x, y, z);
  // Cuerpo (0.6 a 1 m), 33 cm de ancho, 4,5 cm de grosor.
  for (let x = 0.6; x <= 1.0; x += 0.01)
    for (let z = -0.165; z <= 0.165; z += 0.03) for (const y of [-0.0225, 0.0225]) add(x, y, z);
  // Perillas y pastillas: sobresalen hacia +y.
  for (let x = 0.7; x <= 0.95; x += 0.02) for (let z = -0.1; z <= 0.1; z += 0.04) add(x, 0.045, z);
  return pts;
}

describe('alinear un modelo de guitarra (pedido 63)', () => {
  it('el eje más largo es el mástil', () => {
    const { ejes } = ejesPrincipales(guitarraDePuntos((p) => p));
    expect(Math.abs(ejes[0][0])).toBeGreaterThan(0.99);
  });

  it('acomoda una guitarra parada y de espaldas: mástil hacia +x y cara hacia +y', () => {
    // Parada (clavijero arriba, en +y) y mirando hacia -z.
    const parada = guitarraDePuntos(([x, y, z]) => [z, 1 - x, -y]);
    const a = alinear(parada, { largo: 0.99, cejuela: 0.24 });
    // El mástil apunta hacia abajo (hacia el cuerpo) en el modelo original.
    expect(a.x[1]).toBeLessThan(-0.99);
    // La cara de adelante era -z en el original.
    expect(a.y[2]).toBeLessThan(-0.99);
    // La escala sale de la cejuela y la unión del mástil con el cuerpo (traste 16).
    expect(a.escala).toBeGreaterThan(0.5);
    expect(a.anchos[0]).toBeGreaterThan(0);
  });
});
