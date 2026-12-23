/**
 * Cuánto se ve la ficha de una nota que ya sonó. Pedido de Jacobo (2026-12-23): "deben desaparecer un
 * poco más rápido, en las técnicas sí que permanezcan; cuando es rápido, 0 1 0, se sobreponen y no se
 * ve bien el último 0". La cuerda sigue encendida mientras suena: la ficha solo dice dónde se pisó.
 */

/** Segundos que una nota suelta se queda entera después de sonar. */
export const QUEDA = 0.16;
/** Segundos que tarda en irse. */
export const APAGA = 0.12;
/** Segundos antes de la siguiente nota de la cuerda en que empieza a cederle el lugar. */
const CEDE = 0.08;

export interface NotaPresente {
  start: number;
  end: number;
  traste: number;
  /** Técnicas y acordes rasgueados: se quedan mientras suenan. */
  fija: boolean;
  /** Se desliza hasta la siguiente: no se apaga por el camino. */
  desliza?: boolean;
  /** La nota que sigue en la misma cuerda. */
  siguiente?: { start: number; traste: number };
}

/** De 1 (entera) a 0 (ya no está). */
export function presencia(n: NotaPresente, t: number): number {
  if (t < n.start) return 1;
  const hasta = n.fija ? n.end : Math.min(n.end, n.start + QUEDA);
  const suelta = t <= hasta ? 1 : Math.max(0, 1 - (t - hasta) / APAGA);
  const s = n.siguiente;
  if (!s) return suelta;
  // Una cuerda da una sola nota a la vez.
  if (t >= s.start) return 0;
  // En el mismo traste (o al deslizarse) la siguiente la reemplaza en el sitio: sin parpadeo.
  if (n.desliza || s.traste === n.traste) return suelta;
  const cede = Math.min(CEDE, (s.start - n.start) * 0.4);
  return Math.min(suelta, (s.start - t) / cede);
}
