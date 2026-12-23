import { describe, expect, it } from 'vitest';
import { acordeEn, cejilla, lugarPanel, ventanaTrastes } from './panel';

// De la 1.ª (aguda) a la 6.ª cuerda.
const F = [1, 1, 2, 3, 3, 1];
const Am = [0, 1, 2, 2, 0, null];

describe('panel de acordes de la guitarra 3D', () => {
  it('dibuja los acordes abiertos desde la cejuela y los altos desde su traste', () => {
    expect(ventanaTrastes(Am)).toEqual({ desde: 1, cuantos: 4 });
    expect(ventanaTrastes([5, 5, 6, 7, 7, 5])).toEqual({ desde: 5, cuantos: 4 });
  });

  it('reconoce la cejilla del Fa y no la ve en La menor', () => {
    expect(cejilla(F)).toEqual({ traste: 1, de: 1, a: 6 });
    expect(cejilla(Am)).toBeNull();
  });

  it('muestra el acorde cuando se toca, no antes, y lo quita en el solo', () => {
    const a = { start: 1, end: 3, cifrado: 'Am', nombre: 'La menor', forma: Am };
    expect(acordeEn([a], 0.9)).toBeNull();
    expect(acordeEn([a], 1)?.cifrado).toBe('Am');
    expect(acordeEn([a], 4)).toBeNull();
  });

  it('en vertical va abajo y a casi todo el ancho; siempre dentro del cuadro', () => {
    expect(lugarPanel(9 / 16, 'baja').w).toBeGreaterThan(0.9);
    for (const asp of [9 / 16, 1, 16 / 9])
      for (const cam of ['baja', 'frente', 'arriba'] as const) {
        const c = lugarPanel(asp, cam);
        expect(c.x + c.w).toBeLessThan(1);
        expect(c.y + c.h).toBeLessThan(1);
      }
  });
});
