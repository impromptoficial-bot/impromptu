/**
 * Cadena maestra de salida (pedido 32 de Jacobo: con el equipo al 100 % apenas se oía).
 * Compresor suave (empareja lo fuerte y lo suave, como en una mezcla), más volumen y un
 * limitador al final para que nada recorte. La usan el piano y guitarra/bajo/batería, al tocar
 * y al exportar (mismo sonido en el estudio y en el video).
 */
export const VOLUMEN_EXTRA = 1.7; // ≈ +4,6 dB ("bájale un poquito", Jacobo, 2026-12-23)

/** Hasta aquí el sonido pasa intacto; de aquí al máximo se redondea. */
const CODO = 0.8;
const MAXIMO = 0.96;
/** La curva cubre entradas de −4 a 4 (el nodo solo acepta de −1 a 1, por eso se baja antes). */
export const RANGO_TOPE = 4;

/** Redondea un pico: igual hasta CODO y luego se acerca a MAXIMO sin pasarlo. */
export function redondearPico(x: number): number {
  const a = Math.abs(x);
  if (a <= CODO) return x;
  const margen = MAXIMO - CODO;
  return Math.sign(x) * (CODO + margen * Math.tanh((a - CODO) / margen));
}

function curvaTope(): Float32Array<ArrayBuffer> {
  const n = 8193;
  const curva = new Float32Array(n);
  for (let i = 0; i < n; i++) curva[i] = redondearPico(((i / (n - 1)) * 2 - 1) * RANGO_TOPE);
  return curva;
}

export function cadenaMaestra(context: BaseAudioContext): AudioNode {
  const compresor = context.createDynamicsCompressor();
  compresor.threshold.value = -20;
  compresor.knee.value = 10;
  compresor.ratio.value = 3;
  compresor.attack.value = 0.01;
  compresor.release.value = 0.25;
  const volumen = context.createGain();
  volumen.gain.value = VOLUMEN_EXTRA;
  const limitador = context.createDynamicsCompressor();
  limitador.threshold.value = -1.5;
  limitador.knee.value = 0;
  limitador.ratio.value = 20;
  limitador.attack.value = 0.001;
  limitador.release.value = 0.1;
  // El limitador del navegador reacciona en 1 ms y además sube el nivel: los ataques de la guitarra
  // pasaban hasta 1,5 veces el máximo y recortaban. Este último paso los redondea.
  const entrada = context.createGain();
  entrada.gain.value = 1 / RANGO_TOPE;
  const tope = context.createWaveShaper();
  tope.curve = curvaTope();
  compresor.connect(volumen).connect(limitador).connect(entrada).connect(tope);
  tope.connect(context.destination);
  return compresor;
}
