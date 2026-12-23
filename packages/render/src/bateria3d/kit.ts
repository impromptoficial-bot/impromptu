import { Euler, Vector3 } from 'three';

/**
 * Dónde va cada pieza de la batería 3D, en metros: x a la derecha del baterista, y arriba, z hacia
 * él (se sienta en +z, mirando a −z). Kit de rock de cinco cuerpos para diestro, con las medidas
 * reales: bombo de 22", caja de 14", toms de 10" y 12", piso de 16" y platillos de 14", 17" y 21".
 */
export interface Pieza3D {
  id: string;
  tipo: 'tambor' | 'platillo' | 'bombo' | 'pie';
  /** Centro del parche o del platillo. */
  centro: Vector3;
  r: number;
  /** Alto del casco (tambores) o fondo (bombo). */
  casco: number;
  /** Inclinación hacia el baterista y hacia los lados (rad). */
  inclina: number;
  lado: number;
  /** Dónde pega la baqueta, como fracción del radio, desde el centro hacia el baterista. */
  golpe: number;
}

const p = (
  id: string,
  tipo: Pieza3D['tipo'],
  [x, y, z]: [number, number, number],
  r: number,
  casco: number,
  inclina: number,
  lado: number,
  golpe: number,
): Pieza3D => ({ id, tipo, centro: new Vector3(x, y, z), r, casco, inclina, lado, golpe });

export const KIT3D: readonly Pieza3D[] = [
  // El golpe del bombo se ve sobre el aro, entre la caja y los toms: el parche queda tapado.
  p('bombo', 'bombo', [0.05, 0.3, -0.1], 0.28, 0.42, 0, 0, 0),
  p('hihat-pie', 'pie', [-0.62, 0.06, 0.3], 0.05, 0, 0, 0, 0),
  p('caja', 'tambor', [-0.27, 0.64, 0.24], 0.178, 0.14, 0.08, 0, 0.1),
  p('tom-agudo', 'tambor', [-0.13, 0.86, -0.2], 0.127, 0.19, 0.34, -0.06, 0.1),
  p('tom-medio', 'tambor', [0.23, 0.86, -0.2], 0.152, 0.21, 0.34, 0.06, 0.1),
  p('tom-piso', 'tambor', [0.55, 0.62, 0.2], 0.203, 0.38, 0.06, 0.03, 0.1),
  p('hihat', 'platillo', [-0.66, 0.88, 0.12], 0.178, 0, 0, 0, 0.66),
  p('crash', 'platillo', [-0.5, 1.16, -0.34], 0.216, 0, 0.3, -0.1, 0.7),
  p('ride', 'platillo', [0.72, 0.98, -0.27], 0.266, 0, 0.26, 0.12, 0.5),
];

const POR_ID = new Map(KIT3D.map((x) => [x.id, x]));

export function pieza3d(id: string): Pieza3D | undefined {
  return POR_ID.get(id);
}

export function giro(x: Pieza3D): Euler {
  return new Euler(x.inclina, 0, -x.lado);
}

/** Hacia arriba desde el parche. */
export function normal(x: Pieza3D): Vector3 {
  return new Vector3(0, 1, 0).applyEuler(giro(x));
}

/** El punto exacto donde pega la baqueta (y donde cae el golpe). */
export function puntoGolpe(x: Pieza3D): Vector3 {
  if (x.tipo === 'bombo') return new Vector3(x.centro.x, x.centro.y + x.r + 0.035, x.centro.z);
  return new Vector3(0, x.tipo === 'platillo' ? 0.004 : 0.003, x.golpe * x.r)
    .applyEuler(giro(x))
    .add(x.centro);
}
