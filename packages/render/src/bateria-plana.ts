import type { Graphics } from 'pixi.js';

/**
 * Cómo se dibuja la batería en las vistas planas (carriles y batería real). Jacobo, 2026-12-25:
 * los golpes "brillan mucho y se ven como muy genéricos". Ahora cada uno lleva la silueta de su
 * pieza, con cuerpo mate del color del carril, y la luz solo aparece cuando está por sonar.
 */

type Silueta = 'tambor' | 'platillo' | 'hihat' | 'bombo' | 'pedal';

const SILUETA: Readonly<Record<string, Silueta>> = {
  'hihat-pie': 'pedal',
  bombo: 'bombo',
  hihat: 'hihat',
  ride: 'platillo',
  crash: 'platillo',
};
export const siluetaDe = (id: string): Silueta => SILUETA[id] ?? 'tambor';

/** Ancho del golpe en su carril (o respecto del radio de la pieza): los platillos, más anchos. */
export const ANCHO_GOLPE: Readonly<Record<Silueta, number>> = {
  tambor: 0.6,
  platillo: 0.78,
  hihat: 0.68,
  bombo: 0.84,
  pedal: 0.38,
};

const NEGRO = 0x0f0f0e;
const BLANCO = 0xffffff;
const BRONCE = 0xa8843a;

/** Mezcla `a` con `b`: 0 = `a`, 1 = `b`. */
export function mezclar(a: number, b: number, k: number): number {
  const canal = (d: number) => {
    const x = (a >> d) & 255;
    return Math.round(x + (((b >> d) & 255) - x) * k) << d;
  };
  return canal(16) | canal(8) | canal(0);
}

/** Tamaño por fuerza: un golpe fantasma se ve chico; un acento, entero. */
export const tallaGolpe = (velocity: number): number =>
  0.62 + 0.38 * Math.min(1, Math.max(0, velocity / 110));

/** Luz de un golpe según lo que le falta para sonar (o lo que hace que sonó, en vivo): 0 a 1. */
export const luzGolpe = (falta: number): number => Math.max(0, 1 - Math.abs(falta) / 0.35) ** 2;

export interface CajaGolpe {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Un golpe que cae. `v`: fuerza de 0 a 1; `luz`: cuánto se enciende al llegar. */
export function dibujarGolpe(
  g: Graphics,
  id: string,
  caja: CajaGolpe,
  color: number,
  { v, luz, abierto, escala }: { v: number; luz: number; abierto: boolean; escala: number },
): void {
  const { x, y, width: w, height: h } = caja;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const alpha = 0.6 + 0.4 * v;
  const cuerpo = mezclar(color, NEGRO, 0.38 - 0.3 * luz - 0.14 * v);
  const sombra = mezclar(color, NEGRO, 0.74 - 0.3 * luz);
  const filo = mezclar(color, BLANCO, 0.1 + 0.18 * v + 0.5 * luz);
  const fino = Math.max(1, 1.6 * escala);

  /** Platillo de lado: una lente con su filo; la campana, arriba o abajo. */
  const lente = (cyL: number, haciaArriba: boolean) => {
    const s = haciaArriba ? -1 : 1;
    const alto = h * 0.22;
    g.ellipse(cx, cyL + s * alto * 0.7, w * 0.13, h * 0.24).fill({ color: cuerpo, alpha });
    g.poly([x, cyL, cx, cyL + s * alto * 1.5, x + w, cyL, cx, cyL - s * alto * 0.7]).fill({
      color: cuerpo,
      alpha,
    });
    g.moveTo(x, cyL).lineTo(x + w, cyL);
    g.stroke({ width: fino * 1.2, color: filo, alpha });
  };

  switch (siluetaDe(id)) {
    case 'platillo':
      lente(cy + h * 0.12, true);
      break;
    case 'hihat': {
      // Cerrado, los dos platos juntos; abierto, separados y con la varilla a la vista.
      const hueco = h * (abierto ? 0.36 : 0.1);
      if (abierto) {
        g.moveTo(cx, cy - hueco).lineTo(cx, cy + hueco);
        g.stroke({ width: fino, color: filo, alpha: 0.8 * alpha });
      }
      lente(cy - hueco, true);
      lente(cy + hueco, false);
      break;
    }
    case 'bombo': {
      // Barra de canto biselado, con la marca del mazo en el centro.
      const c = Math.min(h * 0.5, w * 0.08);
      const barra = (d: number) => [
        x + c + d,
        y + d,
        x + w - c - d,
        y + d,
        x + w - d,
        cy,
        x + w - c - d,
        y + h - d,
        x + c + d,
        y + h - d,
        x + d,
        cy,
      ];
      g.poly(barra(0)).fill({ color: sombra, alpha });
      g.poly(barra(Math.max(1, h * 0.14))).fill({ color: cuerpo, alpha });
      g.rect(x + c, y, w - 2 * c, fino).fill({ color: filo, alpha });
      g.ellipse(cx, cy, h * 0.42, h * 0.26).fill({ color: sombra, alpha });
      break;
    }
    case 'pedal':
      g.poly([x + w * 0.14, y, x + w * 0.86, y, x + w, y + h, x, y + h]).fill({
        color: cuerpo,
        alpha,
      });
      for (const k of [0.36, 0.64])
        g.rect(x + w * 0.16, y + h * k, w * 0.68, Math.max(1, h * 0.08)).fill({
          color: sombra,
          alpha,
        });
      g.rect(x + w * 0.14, y, w * 0.72, fino).fill({ color: filo, alpha });
      break;
    default: {
      // Tambor visto de lado: casco, torres y los dos aros de metal.
      const aro = Math.max(1.5, h * 0.17);
      const mete = Math.max(1.5, w * 0.035);
      g.rect(x + mete, y + aro * 0.5, w - mete * 2, h - aro).fill({ color: cuerpo, alpha });
      g.rect(x + mete, cy, w - mete * 2, h / 2 - aro * 0.5).fill({ color: sombra, alpha: 0.5 });
      for (const k of [0.22, 0.5, 0.78])
        g.rect(x + w * k - fino / 2, y + h * 0.28, fino, h * 0.44).fill({
          color: filo,
          alpha: 0.55 * alpha,
        });
      g.roundRect(x, y, w, aro, aro / 2).fill({ color: filo, alpha });
      g.roundRect(x, y + h - aro, w, aro, aro / 2).fill({
        color: mezclar(filo, NEGRO, 0.35),
        alpha,
      });
    }
  }
}

/** Cuánto se aplasta cada pieza por verse un poco desde arriba. */
export const achatar = (id: string): number => {
  const s = siluetaDe(id);
  return s === 'bombo' ? 1 : s === 'tambor' ? 0.62 : 0.36;
};

/**
 * Una pieza de la batería, vista un poco desde arriba. `luz` (0 a 1) la enciende con su color;
 * `meneo` mece los platillos.
 */
export function dibujarPieza(
  g: Graphics,
  id: string,
  x: number,
  y: number,
  r: number,
  color: number,
  luz: number,
  meneo = 0,
): void {
  const silueta = siluetaDe(id);
  const ry = r * achatar(id);
  if (silueta === 'platillo' || silueta === 'hihat' || silueta === 'pedal') {
    const alto = ry * (1 + 0.45 * meneo);
    const metal = mezclar(BRONCE, color, 0.15 + 0.6 * luz);
    if (silueta !== 'platillo') {
      // Hi-hat: el plato de abajo asoma.
      g.ellipse(x, y + r * 0.12, r * 0.98, alto).fill(mezclar(metal, NEGRO, 0.55));
    }
    g.ellipse(x, y, r, alto).fill(metal);
    for (const k of [0.84, 0.66, 0.48]) {
      g.ellipse(x, y, r * k, alto * k).stroke({
        width: Math.max(1, r * 0.018),
        color: mezclar(metal, NEGRO, 0.4),
        alpha: 0.55,
      });
    }
    g.ellipse(x, y - alto * 0.08, r * 0.2, alto * 0.32).fill(mezclar(metal, BLANCO, 0.3));
    g.ellipse(x, y, r, alto).stroke({
      width: Math.max(1.5, r * 0.035),
      color: mezclar(color, BLANCO, 0.6 * luz),
      alpha: 0.9,
    });
    return;
  }
  if (silueta === 'bombo') {
    // De frente: aro del color de la pieza, parche negro y la marca del mazo.
    g.circle(x, y, r).fill(mezclar(color, NEGRO, 0.5 - 0.4 * luz));
    g.circle(x, y, r * 0.88).fill(mezclar(0x191918, color, 0.55 * luz));
    g.circle(x, y, r * 0.88).stroke({ width: Math.max(1, r * 0.03), color: NEGRO, alpha: 0.7 });
    g.circle(x, y, r * 0.3).fill({
      color: mezclar(color, BLANCO, 0.4 * luz),
      alpha: 0.35 + luz / 2,
    });
    return;
  }
  // Tambor: casco del color de la pieza, parche arenado y aro metálico.
  const casco = r * 0.5;
  const madera = mezclar(color, NEGRO, 0.55);
  g.ellipse(x, y + casco, r, ry).fill(madera);
  g.rect(x - r, y, r * 2, casco).fill(madera);
  g.rect(x + r * 0.35, y, r * 0.65, casco).fill({ color: NEGRO, alpha: 0.25 });
  for (const k of [-0.62, 0, 0.62]) {
    const baja = ry * Math.sqrt(1 - k * k);
    g.rect(x + r * k - r * 0.03, y + baja, r * 0.06, casco * 0.8).fill({
      color: 0xb9b4aa,
      alpha: 0.6,
    });
  }
  const parche = mezclar(0xb3aea3, color, 0.75 * luz);
  g.ellipse(x, y, r, ry).fill(mezclar(parche, NEGRO, 0.18));
  g.ellipse(x, y, r * 0.8, ry * 0.8).fill(parche);
  g.ellipse(x, y, r, ry).stroke({
    width: Math.max(2, r * 0.08),
    color: mezclar(0x8f8b82, mezclar(color, BLANCO, 0.4), luz),
  });
}

/** El golpe al sonar: una onda sobre la pieza y rayitas cortas que salen de ella. */
export function dibujarImpacto(
  g: Graphics,
  id: string,
  x: number,
  y: number,
  r: number,
  color: number,
  /** Cuánto pasó desde el golpe, de 0 a 1. */
  k: number,
  v: number,
  giro: number,
): void {
  const a = (1 - k) ** 1.5 * (0.45 + 0.55 * v);
  const plano = Math.max(0.45, achatar(id));
  const abre = 1 - (1 - k) ** 2;
  g.ellipse(x, y, r * (0.7 + 0.75 * abre), r * plano * (0.7 + 0.75 * abre)).stroke({
    width: Math.max(1, r * 0.09 * (1 - k)),
    color: mezclar(color, BLANCO, 0.25),
    alpha: 0.85 * a,
  });
  const n = 8;
  for (let i = 0; i < n; i++) {
    const ang = ((i + giro) / n) * Math.PI * 2;
    const de = r * (0.95 + 0.55 * abre);
    const largo = r * 0.26 * (1 - k) * (0.6 + 0.4 * v);
    const [c, s] = [Math.cos(ang), Math.sin(ang) * plano];
    g.moveTo(x + c * de, y + s * de).lineTo(x + c * (de + largo), y + s * (de + largo));
  }
  g.stroke({ width: Math.max(1, r * 0.045), color: mezclar(color, BLANCO, 0.45), alpha: a });
}
