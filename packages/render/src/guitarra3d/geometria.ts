/**
 * Medidas de una guitarra eléctrica real (pedido 63, vista 3D estilo Whammy), en metros. Los
 * trastes siguen la regla de los doce semitonos: cada traste acorta la cuerda en 2^(-1/12).
 */

/** Largo de cuerda (escala) de una eléctrica de 25,5 pulgadas. */
export const ESCALA = 0.648;
export const TRASTES = 22;
/** Ancho del diapasón en la cejuela y en el último traste. */
export const ANCHO_CEJUELA = 0.043;
export const ANCHO_FINAL = 0.057;
/** Grueso de la cejuela (queda del lado del clavijero). */
export const GRUESO_CEJUELA = 0.004;

/** Distancia desde la cejuela hasta el traste f (0 = la cejuela). */
export function trasteX(f: number): number {
  return ESCALA * (1 - Math.pow(2, -f / 12));
}

/** Donde se pisa el traste f: un poco antes del alambre (0 = cuerda al aire, sobre la cejuela). */
export function centroTraste(f: number): number {
  if (f <= 0) return -GRUESO_CEJUELA / 2;
  const a = trasteX(f - 1);
  const b = trasteX(f);
  return a + (b - a) * 0.62;
}

/** Ancho del mástil en la cejuela y en el último traste (cada modelo trae el suyo). */
export type Anchos = readonly [number, number];
export const ANCHOS_REALES: Anchos = [ANCHO_CEJUELA, ANCHO_FINAL];

export function anchoEn(x: number, anchos: Anchos = ANCHOS_REALES): number {
  const fin = trasteX(TRASTES);
  const k = Math.max(0, Math.min(1, x / fin));
  return anchos[0] + (anchos[1] - anchos[0]) * k;
}

/**
 * Posición de la cuerda a lo ancho (z), con la 1 (la más aguda) del lado negativo: con el clavijero
 * arriba la grave queda a la izquierda, como en una guitarra de diestro y en los diagramas de
 * acordes (BUG-012: estaba al revés). Las cuerdas ocupan el 84 % del ancho y se abren hacia el
 * puente.
 */
export function cuerdaZ(
  cuerda: number,
  cuerdas: number,
  x: number,
  anchos: Anchos = ANCHOS_REALES,
): number {
  const uso = anchoEn(Math.max(0, x), anchos) * 0.84;
  const paso = uso / (cuerdas - 1);
  return (cuerda - 1) * paso - uso / 2;
}

/** Dónde se ve una nota sobre el diapasón: el traste que se pisa y su cuerda. */
export function posicionNota(
  cuerda: number,
  traste: number,
  cuerdas: number,
  anchos: Anchos = ANCHOS_REALES,
): { x: number; z: number } {
  const x = centroTraste(traste);
  return { x, z: cuerdaZ(cuerda, cuerdas, x, anchos) };
}

/** Marcas del diapasón (puntos); el 12 lleva dos. */
export const MARCAS = [3, 5, 7, 9, 12, 15, 17, 19, 21] as const;
