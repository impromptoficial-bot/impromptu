/**
 * Qué subir y qué bajar al sincronizar las piezas con la nube (pedido 69). Es una función
 * pura para poder probarla: la regla de oro es que **nunca se pierde una pieza local**.
 *
 * - Solo en este equipo → se sube.
 * - Solo en la nube → se baja (si no está marcada como borrada).
 * - En los dos → gana la más reciente; si son iguales, no se toca.
 * - Borrada en la nube → se quita de este equipo solo si este equipo ya la había
 *   sincronizado antes y no la cambió después del borrado. Si no, se vuelve a subir: así
 *   la primera vez que alguien entra a su cuenta nada de lo que ya tenía desaparece.
 */

export interface Local {
  id: string;
  /** ISO 8601: cuándo cambió por última vez en este equipo. */
  actualizado: string;
}

export interface Remota {
  id: string;
  actualizado: string;
  borrado: boolean;
}

export interface Plan {
  subir: string[];
  bajar: string[];
  quitarLocal: string[];
}

export function planear(
  locales: readonly Local[],
  remotas: readonly Remota[],
  /** Ids que este equipo ya sincronizó alguna vez. */
  yaSincronizadas: ReadonlySet<string>,
): Plan {
  const plan: Plan = { subir: [], bajar: [], quitarLocal: [] };
  const nube = new Map(remotas.map((r) => [r.id, r]));
  const aqui = new Map(locales.map((l) => [l.id, l]));

  for (const l of locales) {
    const r = nube.get(l.id);
    if (!r) {
      plan.subir.push(l.id);
      continue;
    }
    const cmp = comparar(l.actualizado, r.actualizado);
    if (r.borrado) {
      if (yaSincronizadas.has(l.id) && cmp <= 0) plan.quitarLocal.push(l.id);
      else plan.subir.push(l.id);
      continue;
    }
    if (cmp > 0) plan.subir.push(l.id);
    else if (cmp < 0) plan.bajar.push(l.id);
  }
  for (const r of remotas) if (!r.borrado && !aqui.has(r.id)) plan.bajar.push(r.id);
  return plan;
}

/** Compara dos fechas ISO por su instante (no por el texto: la nube devuelve otro formato). */
export function comparar(a: string, b: string): number {
  const d = Date.parse(a) - Date.parse(b);
  // Diferencias de menos de 1 ms son el redondeo de Postgres (microsegundos).
  return Math.abs(d) < 1 ? 0 : Math.sign(d);
}
