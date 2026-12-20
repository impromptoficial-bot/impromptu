import { trasteX } from './geometria';

/**
 * Alinear un modelo de guitarra cualquiera (pedido 63, P25): cada modelo viene con su tamaño y su
 * orientación. Con los ejes principales de sus vértices (análisis de componentes principales) se
 * sabe hacia dónde va el mástil (el eje más largo), el ancho del cuerpo (el segundo) y hacia dónde
 * mira la guitarra (el tercero). Con eso se lleva a las medidas de la escena: mástil en +X (del
 * clavijero al cuerpo), cara de adelante en +Y.
 */

export type Vec3 = [number, number, number];

const punto = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cruz = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const por = (a: Vec3, k: number): Vec3 => [a[0] * k, a[1] * k, a[2] * k];

/** Ejes principales de una nube de puntos (x, y, z seguidos), del de más variación al de menos. */
export function ejesPrincipales(p: ArrayLike<number>): { centro: Vec3; ejes: [Vec3, Vec3, Vec3] } {
  const n = Math.floor(p.length / 3);
  const c: Vec3 = [0, 0, 0];
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) c[k]! += p[i * 3 + k]! / n;
  const m = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];
  for (let i = 0; i < n; i++) {
    const d = [p[i * 3]! - c[0], p[i * 3 + 1]! - c[1], p[i * 3 + 2]! - c[2]];
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) m[a]![b]! += (d[a]! * d[b]!) / n;
  }
  // Jacobi: diagonaliza la matriz simétrica 3×3.
  const v = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ];
  for (let barrido = 0; barrido < 50; barrido++) {
    let p0 = 0;
    let q0 = 1;
    let mayor = 0;
    for (let a = 0; a < 3; a++)
      for (let b = a + 1; b < 3; b++)
        if (Math.abs(m[a]![b]!) > mayor) {
          mayor = Math.abs(m[a]![b]!);
          p0 = a;
          q0 = b;
        }
    if (mayor < 1e-14) break;
    const theta = 0.5 * Math.atan2(2 * m[p0]![q0]!, m[q0]![q0]! - m[p0]![p0]!);
    const co = Math.cos(theta);
    const si = Math.sin(theta);
    for (let k = 0; k < 3; k++) {
      const a = m[k]![p0]!;
      const b = m[k]![q0]!;
      m[k]![p0] = co * a - si * b;
      m[k]![q0] = si * a + co * b;
    }
    for (let k = 0; k < 3; k++) {
      const a = m[p0]![k]!;
      const b = m[q0]![k]!;
      m[p0]![k] = co * a - si * b;
      m[q0]![k] = si * a + co * b;
    }
    for (let k = 0; k < 3; k++) {
      const a = v[k]![p0]!;
      const b = v[k]![q0]!;
      v[k]![p0] = co * a - si * b;
      v[k]![q0] = si * a + co * b;
    }
  }
  const orden = [0, 1, 2].sort((a, b) => m[b]![b]! - m[a]![a]!);
  const ejes = orden.map((j) => [v[0]![j]!, v[1]![j]!, v[2]![j]!] as Vec3) as [Vec3, Vec3, Vec3];
  return { centro: c, ejes };
}

export interface Alineacion {
  /** Base nueva: el mástil (hacia el cuerpo), la cara de adelante y el ancho. */
  x: Vec3;
  y: Vec3;
  z: Vec3;
  /** Escala para que la guitarra mida `largo`. */
  escala: number;
  /** Ancho del mástil del modelo en la cejuela y junto al cuerpo (m, ya escalado). */
  anchos: [number, number];
  /** Corrimiento (ya en la base nueva y escalado) para que la cejuela quede en x = 0. */
  desplazamiento: Vec3;
}

/**
 * Cómo acomodar un modelo: `largo` (m) es el largo total real de la guitarra y `cejuela`, la
 * distancia de la punta del clavijero a la cejuela. `frente` (1 o -1) invierte la cara si el
 * modelo la trae al revés. Las cuerdas del modelo quedan a 4 mm sobre y = 0, como las de la
 * escena.
 */
export function alinear(
  p: ArrayLike<number>,
  opciones: { largo: number; cejuela: number; frente?: 1 | -1; trasteUnion?: number },
): Alineacion {
  const { ejes } = ejesPrincipales(p);
  const ancho = ejes[1];
  let x = ejes[0];
  let cara = ejes[2];
  const n = Math.floor(p.length / 3);
  const proy = (e: Vec3, i: number) =>
    p[i * 3]! * e[0] + p[i * 3 + 1]! * e[1] + p[i * 3 + 2]! * e[2];
  // El cuerpo es la punta más ancha: el mástil debe apuntar hacia él.
  let min = Infinity;
  let max = -Infinity;
  for (let i = 0; i < n; i++) {
    const v = proy(x, i);
    min = Math.min(min, v);
    max = Math.max(max, v);
  }
  const anchoEnTramo = (desde: number, hasta: number) => {
    let a = Infinity;
    let b = -Infinity;
    for (let i = 0; i < n; i++) {
      const v = proy(x, i);
      if (v < desde || v > hasta) continue;
      const w = proy(ancho, i);
      a = Math.min(a, w);
      b = Math.max(b, w);
    }
    return b > a ? b - a : 0;
  };
  const tramo = (max - min) * 0.2;
  if (anchoEnTramo(min, min + tramo) > anchoEnTramo(max - tramo, max)) {
    x = por(x, -1);
    [min, max] = [-max, -min];
  }
  // La cara de adelante: perillas, pastillas y cuerdas sobresalen hacia ese lado (asimetría).
  let media = 0;
  let cubo = 0;
  for (let i = 0; i < n; i++) media += proy(cara, i) / n;
  for (let i = 0; i < n; i++) cubo += (proy(cara, i) - media) ** 3;
  if (cubo < 0) cara = por(cara, -1);
  if (opciones.frente === -1) cara = por(cara, -1);
  const z = cruz(x, cara);
  const z0 = z;
  // Primero, a su largo real, con la punta del clavijero en 0.
  const escala0 = opciones.largo / (max - min);
  const dx0 = -min * escala0;
  // Después, con dos puntos del propio modelo: donde empieza el mástil angosto (la cejuela) y
  // donde se une al cuerpo (el traste `trasteUnion`, 16 en las de estilo Stratocaster). Así los
  // trastes de la escena quedan sobre los del modelo, sean cuales sean sus proporciones.
  const anchoRebanada = new Map<number, [number, number, number]>();
  for (let i = 0; i < n; i++) {
    const lx = proy(x, i) * escala0 + dx0;
    const k = Math.floor(lx / 0.01);
    const zz = proy(z0, i) * escala0;
    const r = anchoRebanada.get(k) ?? [Infinity, -Infinity, 0];
    anchoRebanada.set(k, [Math.min(r[0], zz), Math.max(r[1], zz), r[2] + 1]);
  }
  // Ancho de cada rebanada de 1 cm (las de muy pocos puntos no cuentan).
  const anchoDe = (k: number) => {
    const r = anchoRebanada.get(k);
    return r && r[2] >= 3 ? r[1] - r[0] : null;
  };
  const total = Math.ceil(opciones.largo / 0.01);
  let anchoCuerpo = 0;
  for (let k = 0; k <= total; k++) anchoCuerpo = Math.max(anchoCuerpo, anchoDe(k) ?? 0);
  // El cuerpo empieza donde el ancho salta (pasada la mitad delantera de la guitarra).
  let jb = -1;
  for (let k = Math.floor(total * 0.3); k <= total; k++) {
    const w = anchoDe(k);
    if (w !== null && w > anchoCuerpo * 0.45) {
      jb = k;
      break;
    }
  }
  // Ancho típico del mástil justo antes del cuerpo; hacia atrás, hasta que se ensancha (clavijero).
  const delMastil: number[] = [];
  for (let k = jb - 15; k < jb; k++) {
    const w = anchoDe(k);
    if (w !== null) delMastil.push(w);
  }
  delMastil.sort((p, q) => p - q);
  const tipico = delMastil[Math.floor(delMastil.length / 2)] ?? 0;
  // Se salta la transición al cuerpo (rebanadas anchas justo antes) y se camina por el mástil.
  let desdeK = jb - 1;
  while (desdeK > 0 && (anchoDe(desdeK) ?? 0) > tipico * 1.35) desdeK--;
  jb = desdeK + 1;
  let ja = jb;
  for (let k = desdeK; k >= 0; k--) {
    const w = anchoDe(k);
    if (w === null || w < tipico * 0.3) continue;
    if (w > tipico * 1.35) break;
    ja = k;
  }
  const a0 = ja * 0.01;
  const b0 = jb * 0.01;
  const limite = tipico * 1.35 || 0.075;
  const usarUnion = jb > 0 && b0 - a0 > 0.12;
  const k = usarUnion ? trasteX(opciones.trasteUnion ?? 16) / (b0 - a0) : 1;
  const escala = escala0 * k;
  // Cejuela en x = 0 (si no se halló el mástil, se usa la medida de `cejuela`).
  const dx = usarUnion ? (dx0 - a0) * k : -opciones.cejuela - min * escala;
  // Altura de las cuerdas y centro del mástil: se mide en rebanadas de 2 cm a lo largo del
  // mástil y solo cuentan las angostas (mástil puro: ni el clavijero ni los cuernos del cuerpo).
  const rebanadas = new Map<number, { zMin: number; zMax: number; alto: number }>();
  for (let i = 0; i < n; i++) {
    const lx = proy(x, i) * escala + dx;
    if (lx < 0 || lx > 0.4) continue;
    const k = Math.floor(lx / 0.02);
    const r = rebanadas.get(k) ?? { zMin: Infinity, zMax: -Infinity, alto: -Infinity };
    const zz = proy(z, i) * escala;
    r.zMin = Math.min(r.zMin, zz);
    r.zMax = Math.max(r.zMax, zz);
    r.alto = Math.max(r.alto, proy(cara, i) * escala);
    rebanadas.set(k, r);
  }
  const angostas = [...rebanadas.values()].filter(
    (r) => r.zMax - r.zMin < limite * k && r.zMax - r.zMin > tipico * 0.3 * k,
  );
  const alto = angostas.reduce((m, r) => Math.max(m, r.alto), -Infinity);
  const dy = Number.isFinite(alto) ? 0.004 - alto : 0;
  const dz =
    angostas.length > 0
      ? -angostas.reduce((s, r) => s + (r.zMin + r.zMax) / 2, 0) / angostas.length
      : 0;
  // Ancho del mástil: en la cejuela (o el típico, si no se halló) y junto al cuerpo.
  const enCejuela = usarUnion ? (anchoDe(ja) ?? tipico) * k : 0.043;
  const enUnion = usarUnion ? tipico * k : 0.057;
  return {
    x,
    y: cara,
    z,
    escala,
    anchos: [Math.min(enCejuela, enUnion), enUnion],
    desplazamiento: [dx, dy, dz],
  };
}

export { punto as productoPunto };
