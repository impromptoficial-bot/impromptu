/** Milisegundos por cuadro a partir de los cuales el movimiento deja de verse fluido. */
const LENTO = 21;
const CUADROS = 40;
/** Un cuadro así de largo puede ser un salto suelto; varios seguidos, un equipo que no puede. */
const SALTO = 120;
const SALTOS_SEGUIDOS = 3;

/**
 * Decide si la guitarra se dibuja suavizada. Mientras suena mide cuánto tarda cada cuadro de verdad;
 * si el equipo no alcanza a ir fluido, suelta el suavizado (lo más caro en una gráfica integrada).
 * En pausa vuelve (la imagen quieta es la que se mira con calma), salvo en un equipo sin gráfica,
 * donde un solo cuadro suavizado traba la página.
 */
export class Ritmo {
  private antes = 0;
  private tAntes = Number.NaN;
  private suma = 0;
  private cuantos = 0;
  private lento = false;
  private saltos = 0;
  private sinGrafica = false;

  /** `t`: segundo de la pieza; `ahora`: reloj en ms. Devuelve si este cuadro va suavizado. */
  suavizado(t: number, ahora: number): boolean {
    const quieto = t === this.tAntes;
    const ms = ahora - this.antes;
    this.antes = ahora;
    this.tAntes = t;
    if (this.sinGrafica) return false;
    // Los saltos grandes sueltos son pausas, cambios de pestaña o cargas, no lentitud al dibujar.
    this.saltos = ms >= SALTO ? this.saltos + 1 : 0;
    if (this.saltos >= SALTOS_SEGUIDOS) {
      this.sinGrafica = true;
      return false;
    }
    if (quieto) return true;
    if (!this.lento && ms > 0 && ms < SALTO) {
      this.suma += ms;
      if (++this.cuantos === CUADROS) {
        this.lento = this.suma / CUADROS > LENTO;
        this.suma = this.cuantos = 0;
      }
    }
    return !this.lento;
  }
}
