import type { NoteEvent } from '@impromptu/core';

/**
 * Con qué se toca cada golpe de batería (pedido 40 de Jacobo: "la baqueta con la que deben
 * tocar"): R (mano derecha), L (izquierda), RF (pie derecho, el bombo) o LF (pie izquierdo,
 * el hi-hat). Reglas de baterista, para alguien
 * diestro con el hi-hat a la izquierda:
 * - bombo con el pie derecho (RF) y hi-hat de pie con el izquierdo (LF); si la pieza pide doble
 *   bombo, los golpes rápidos se alternan RF-LF;
 * - hi-hat, ride y crash: R (la mano que lleva el ritmo); dos platillos juntos, uno con cada mano;
 * - si la caja o un tom suena junto con un platillo, va con la L;
 * - caja y toms seguidos y rápidos se alternan R-L-R-L (golpes sencillos).
 */
export type Baqueta = 'R' | 'L' | 'RF' | 'LF';

const PIES = new Set([35, 36, 44]);
/** Platillos (y cencerro), de izquierda a derecha en el kit. */
const PLATILLOS_EN_ORDEN = [42, 46, 49, 55, 57, 56, 53, 51, 59, 52];
const PLATILLOS = new Set(PLATILLOS_EN_ORDEN);
/** Golpes a menos de esto suenan "juntos". */
const JUNTOS = 0.03;
/** Golpes de caja o toms más seguidos que esto se alternan. */
const RAPIDO = 0.22;

/** Bombos más seguidos que esto (s) ya no son de un solo pie. */
const DOS_PIES = 0.2;

/**
 * Qué golpes de bombo hace el pie izquierdo (con doble pedal o dos bombos): los rápidos se alternan
 * derecho, izquierdo, derecho; después de una pausa vuelve a empezar el derecho.
 */
export function pies(tiempos: readonly number[], dos: boolean): boolean[] {
  let izquierdo = false;
  return tiempos.map((t, i) => {
    izquierdo = dos && i > 0 && t - tiempos[i - 1]! < DOS_PIES ? !izquierdo : false;
    return izquierdo;
  });
}

/** Tan seguidos (s) no los da un solo pie, ni siquiera de a dos. */
const IMPOSIBLE_UN_PIE = 0.11;

/** ¿La pieza pide doble bombo? Cuatro golpes rápidos en fila, o dos pegados. */
export function pideDosPies(tiempos: readonly number[]): boolean {
  let fila = 1;
  for (let i = 1; i < tiempos.length; i++) {
    const hueco = tiempos[i]! - tiempos[i - 1]!;
    if (hueco > JUNTOS && hueco < IMPOSIBLE_UN_PIE) return true;
    fila = hueco < DOS_PIES ? fila + 1 : 1;
    if (fila >= 4) return true;
  }
  return false;
}

export function baquetas(notas: readonly NoteEvent[]): Map<string, Baqueta> {
  const salida = new Map<string, Baqueta>();
  const ordenadas = [...notas].sort((a, b) => a.start - b.start);
  let ultimaMano: { t: number; mano: Baqueta } | null = null;
  for (let i = 0; i < ordenadas.length;) {
    const t0 = ordenadas[i]!.start;
    let j = i;
    while (j < ordenadas.length && ordenadas[j]!.start - t0 < JUNTOS) j++;
    const grupo = ordenadas.slice(i, j);
    i = j;
    const hayPlatillo = grupo.some((n) => PLATILLOS.has(n.pitch));
    const tambores = grupo.filter((n) => !PIES.has(n.pitch) && !PLATILLOS.has(n.pitch));
    for (const n of grupo) {
      if (PIES.has(n.pitch)) salida.set(n.id, n.pitch === 44 ? 'LF' : 'RF');
      else if (PLATILLOS.has(n.pitch)) salida.set(n.id, 'R');
    }
    // Dos platillos a la vez: el de la izquierda con la zurda (una mano no puede con los dos).
    const platillos = grupo
      .filter((n) => PLATILLOS.has(n.pitch))
      .sort((a, b) => PLATILLOS_EN_ORDEN.indexOf(a.pitch) - PLATILLOS_EN_ORDEN.indexOf(b.pitch));
    if (platillos.length > 1) salida.set(platillos[0]!.id, 'L');
    if (tambores.length === 0) {
      if (hayPlatillo) ultimaMano = { t: t0, mano: 'R' };
      continue;
    }
    if (hayPlatillo) {
      // La mano derecha está en el platillo: los tambores con la izquierda.
      for (const n of tambores) salida.set(n.id, 'L');
      ultimaMano = { t: t0, mano: 'L' };
      continue;
    }
    // Dos tambores a la vez: uno con cada mano (el más agudo con la derecha).
    if (tambores.length > 1) {
      const porAltura = [...tambores].sort((a, b) => b.pitch - a.pitch);
      porAltura.forEach((n, k) => salida.set(n.id, k % 2 === 0 ? 'R' : 'L'));
      ultimaMano = { t: t0, mano: 'R' };
      continue;
    }
    // Un tambor solo: alterna si viene rápido detrás del anterior; si no, empieza con la D.
    const mano: Baqueta =
      ultimaMano && t0 - ultimaMano.t < RAPIDO ? (ultimaMano.mano === 'R' ? 'L' : 'R') : 'R';
    salida.set(tambores[0]!.id, mano);
    ultimaMano = { t: t0, mano };
  }
  // Doble bombo: los rápidos van un pie y un pie (antes salían todos con el derecho).
  const bombos = ordenadas.filter((n) => n.pitch === 35 || n.pitch === 36);
  const tiempos = bombos.map((n) => n.start);
  const zurdos = pies(tiempos, pideDosPies(tiempos));
  bombos.forEach((n, i) => zurdos[i] && salida.set(n.id, 'LF'));
  return salida;
}
