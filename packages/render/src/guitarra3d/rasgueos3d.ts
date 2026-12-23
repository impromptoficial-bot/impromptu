import type { Rasgueo } from '../rasgueo';

/**
 * Rasgueos en la guitarra 3D. Con seis notas por golpe y ocho golpes a la vez en pantalla no se
 * leía ninguno (Jacobo, 2026-12-22: "que rasguee, a ver cómo se ve"): la forma del acorde se ve una
 * vez, sobre el mástil, y los golpes que la repiten caen pequeños con su flecha.
 */
export interface Rasgueo3D {
  time: number;
  dir: Rasgueo['dir'];
  /** El mismo acorde del golpe anterior: la mano no cambia de forma. */
  repite: boolean;
}

/** Pausa (s) después de la cual el mismo acorde se vuelve a mostrar entero. */
const PAUSA = 1.5;

/** Marca qué golpes repiten el acorde que ya está pisado (aunque toquen menos cuerdas). */
export function marcarRepetidos(
  golpes: readonly {
    time: number;
    dir: Rasgueo['dir'];
    notas: readonly { cuerda: number; traste: number }[];
  }[],
): Rasgueo3D[] {
  let acorde = new Map<number, number>();
  let antes = -Infinity;
  return golpes.map(({ time, dir, notas }) => {
    const iguales = notas.filter((n) => acorde.get(n.cuerda) === n.traste).length;
    const choca = notas.some((n) => (acorde.get(n.cuerda) ?? n.traste) !== n.traste);
    const repite = !choca && iguales >= 2 && time - antes < PAUSA;
    if (!repite) acorde = new Map();
    for (const n of notas) acorde.set(n.cuerda, n.traste);
    antes = time;
    return { time, dir, repite };
  });
}

/** Índice del último golpe que ya sonó en `t` (−1 si ninguno). */
export function golpeActual(golpes: readonly { time: number }[], t: number): number {
  let lo = 0;
  let hi = golpes.length;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    if (golpes[m]!.time <= t) lo = m + 1;
    else hi = m;
  }
  return lo - 1;
}

/**
 * Si las notas del golpe `i` van grandes y con número: el que suena y el siguiente cuando cambia
 * de acorde. Los demás van pequeños.
 */
export function destacado(golpes: readonly Rasgueo3D[], i: number, actual: number): boolean {
  if (i === actual) return true;
  return i === actual + 1 && !golpes[i]!.repite;
}
