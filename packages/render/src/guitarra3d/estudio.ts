import {
  BackSide,
  Color,
  Mesh,
  MeshBasicMaterial,
  PMREMGenerator,
  PlaneGeometry,
  Scene,
  SphereGeometry,
} from 'three';
import type { Texture, WebGLRenderer } from 'three';

/** Paneles de luz: ancho, alto, posición y brillo (lineal, por encima de 1 = luz fuerte). */
const PANELES: readonly {
  tam: [number, number];
  pos: [number, number, number];
  luz: [number, number, number];
}[] = [
  // Ventana cálida partida en dos: el reflejo con borde es lo que hace creíble el metal. Va hacia el
  // frente y no detrás del mástil: ahí la tapa plana del cuerpo la reflejaba entera hacia la cámara
  // baja y las guitarras rojas salían rosadas.
  { tam: [1.4, 3], pos: [-1.6, 4.4, 4.6], luz: [2.6, 2.4, 2.1] },
  { tam: [1.4, 3], pos: [0.4, 4.4, 4.6], luz: [2.6, 2.4, 2.1] },
  // Resplandor tenue detrás del clavijero: es lo que refleja la tapa negra, para que no se pierda.
  { tam: [5, 4], pos: [-4.6, 5.4, 0], luz: [0.75, 0.8, 1] },
  // Techo largo sobre el mástil: dibuja una línea de brillo a lo largo de las cuerdas.
  { tam: [7, 0.7], pos: [1.5, 6, -1.8], luz: [1.5, 1.55, 1.7] },
  // Rellenos de los lados, con los neones de la escena.
  { tam: [2.6, 4.6], pos: [-1, 1.6, -6], luz: [0.25, 1.15, 1.35] },
  { tam: [2.6, 4.6], pos: [5.5, 1.8, -3.5], luz: [1.25, 0.35, 0.95] },
  { tam: [3, 4], pos: [2, 1.2, 6], luz: [0.75, 0.68, 0.6] },
];

/**
 * El estudio que se refleja en la guitarra: una sala oscura con pocos paneles muy brillantes y de
 * borde definido. El metal no tiene color propio, solo se ve metal por lo que refleja; con una sala
 * clara y pareja (la de antes) salía gris plano o encandilaba, según el modelo.
 */
export function estudio(renderer: WebGLRenderer): Texture {
  const sala = new Scene();
  const fondo = new Mesh(
    new SphereGeometry(12, 16, 12),
    new MeshBasicMaterial({ color: new Color(0.06, 0.055, 0.085), side: BackSide }),
  );
  sala.add(fondo);
  for (const p of PANELES) {
    const m = new Mesh(
      new PlaneGeometry(...p.tam),
      new MeshBasicMaterial({ color: new Color(...p.luz), side: 2 }),
    );
    m.position.set(...p.pos);
    m.lookAt(0, 0, 0);
    sala.add(m);
  }
  const pmrem = new PMREMGenerator(renderer);
  const textura = pmrem.fromScene(sala, 0.008).texture;
  pmrem.dispose();
  sala.traverse((o) => {
    const m = o as Mesh<PlaneGeometry, MeshBasicMaterial>;
    if (!m.isMesh) return;
    m.geometry.dispose();
    m.material.dispose();
  });
  return textura;
}
