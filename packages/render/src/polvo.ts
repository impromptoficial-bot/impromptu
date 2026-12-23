import type { NoteEvent } from '@impromptu/core';
import { burstSeed, rng } from './sparks';

/**
 * Polvo de luz: hilos de puntitos que salen de la tecla, suben y se enredan como humo (las
 * referencias de Jacobo). Cada nota tiene unos pocos caminos fijos, que se calculan una sola vez, y
 * los puntos los recorren: por eso se ven hilos y no una nube suelta, y cuesta muy poco por cuadro.
 * Sin estado: el mismo `t` da siempre lo mismo, en vivo y en el video (BUGS B-012).
 */
export interface Grano {
  x: number;
  y: number;
  tam: number;
  alfa: number;
}

export interface OpcionesPolvo {
  /** 0 a 2: cuántos puntos. */
  cantidad: number;
  /** 0 a 2: hasta dónde suben. */
  altura: number;
  /** 0 a 2: cuánto se enredan. */
  remolino: number;
  /** Centro de la tecla y línea de golpe (px). */
  x: number;
  y: number;
  ancho: number;
  /** Respecto a un cuadro de 1080 px de alto. */
  escala: number;
  /** 1 lo normal; menos cuando suenan muchas notas a la vez, para repartir los puntos. */
  reparto?: number;
}

/** Vida de un punto y cuánto tiempo sigue saliendo polvo de una tecla sostenida (s). */
export const VIDA_POLVO = 1.7;
const SALE = 0.5;
const PASO = 1 / 30;
const PASOS = Math.ceil(VIDA_POLVO / PASO) + 1;
const HILOS = 5;
/** Caminos guardados a la vez (unas 800 notas). */
const CAMINOS = 4000;

/** Camino de un hilo en px de un cuadro de 1080, desde la tecla: x, y seguidos. */
export function caminoHilo(semilla: number, altura: number, remolino: number): Float32Array {
  const azar = rng(semilla);
  const camino = new Float32Array(PASOS * 2);
  const a = azar() * 6.283;
  const b = azar() * 6.283;
  const c = azar() * 6.283;
  const lado = (azar() - 0.5) * 2;
  let x = 0;
  let y = 0;
  for (let i = 1; i < PASOS; i++) {
    const edad = i * PASO;
    // Sale con fuerza y se va frenando; el giro crece a medida que se frena.
    const sube = altura * (105 + 560 * Math.exp(-edad * 3.6));
    const suelta = Math.min(1, edad * 2.6) * remolino;
    // Remolinos: el rotacional de una suma de ondas, que nunca amontona los hilos.
    const gx =
      Math.cos(y * 0.031 + a) * 1.1 + Math.cos(y * 0.067 - x * 0.021 + b) * 0.8 + lado * 0.5;
    const gy = Math.sin(x * 0.037 + c) * 0.9 + Math.sin(x * 0.071 + y * 0.018 + a) * 0.6;
    x += (gx * 140 * suelta + lado * 26) * PASO;
    y += (sube + gy * 78 * suelta) * PASO;
    camino[i * 2] = x;
    camino[i * 2 + 1] = y;
  }
  return camino;
}

/** Guarda los caminos por nota: se piden en cada cuadro y no cambian. */
export class Polvo {
  private readonly caminos = new Map<number, Float32Array>();
  private clave = '';

  private camino(semilla: number, o: OpcionesPolvo): Float32Array {
    let camino = this.caminos.get(semilla);
    if (!camino) {
      // Se va el más viejo, no todos: vaciarla entera hacía recalcular miles por cuadro.
      if (this.caminos.size >= CAMINOS) this.caminos.delete(this.caminos.keys().next().value!);
      camino = caminoHilo(semilla, o.altura, o.remolino);
      this.caminos.set(semilla, camino);
    }
    return camino;
  }

  /** Agrega a `salida` los puntos vivos de una nota en el instante `t`. */
  nota(note: NoteEvent, t: number, o: OpcionesPolvo, salida: Grano[]): void {
    if (o.cantidad <= 0 || t < note.start) return;
    const clave = `${o.altura}|${o.remolino}`;
    if (clave !== this.clave) {
      this.caminos.clear();
      this.clave = clave;
    }
    const v = note.velocity / 127;
    const sale = Math.min(SALE, Math.max(0.12, note.end - note.start));
    const reparto = Math.min(1, o.reparto ?? 1);
    const hilos = Math.max(1, Math.round(HILOS * Math.sqrt(reparto)));
    const porHilo = Math.max(
      1,
      Math.round((40 * o.cantidad * (0.5 + 0.5 * v) * reparto * HILOS) / hilos),
    );
    for (let h = 0; h < hilos; h++) {
      const semilla = burstSeed(note, 1000 + h);
      let camino: Float32Array | null = null;
      const azar = rng(semilla ^ 0x5bd1e995);
      const x0 = (azar() - 0.5) * o.ancho * 0.7;
      for (let i = 0; i < porHilo; i++) {
        // Más puntos al principio: el golpe levanta más polvo que la tecla sostenida.
        const nace = note.start + sale * azar() ** 1.6;
        const vida = VIDA_POLVO * (0.4 + 0.6 * azar());
        const abre = azar() - 0.5;
        const abreY = azar() - 0.5;
        const brillo = azar();
        // Cada punto recorre el hilo a su paso: se estira en vez de subir en montón.
        const ritmo = 0.35 + 0.75 * azar();
        const edad = t - nace;
        if (edad < 0 || edad >= vida) continue;
        camino ??= this.camino(semilla, o);
        const paso = (edad * ritmo) / PASO;
        const k = Math.min(PASOS - 2, Math.floor(paso));
        const f = paso - k;
        const px = camino[k * 2]! + (camino[k * 2 + 2]! - camino[k * 2]!) * f;
        const py = camino[k * 2 + 1]! + (camino[k * 2 + 3]! - camino[k * 2 + 1]!) * f;
        const suelto = 4 + 26 * edad;
        const queda = 1 - edad / vida;
        salida.push({
          x: o.x + x0 + (px + abre * suelto) * o.escala,
          y: o.y - (py + abreY * suelto) * o.escala,
          // Unos pocos granos grandes que titilan entre muchos finos.
          tam: (brillo > 0.93 ? 6.5 : 2.5 + 1.6 * brillo) * Math.max(o.escala, 0.45),
          alfa:
            (0.55 + 0.45 * v) *
            Math.pow(queda, 0.8) *
            Math.min(1, edad / 0.05) *
            (0.7 + 0.3 * Math.sin(edad * 21 + brillo * 40)),
        });
      }
    }
  }
}
