/**
 * Las guitarras 3D a elegir (P25, decidido por Jacobo el 2026-12-20: las tres). Modelos de
 * Sketchfab con licencia CC-BY 4.0 verificada en su license.txt; el crédito va en "Acerca de".
 * Se sirven desde `modelos3d/<id>/scene.gltf` y se bajan solo al elegirlos.
 */
export interface ModeloGuitarra {
  id: 'renend' | 'kastorides' | 'logan';
  nombre: string;
  autor: string;
  /** Piezas del modelo que no se muestran (la negra trae también una versión gastada). */
  ocultar?: readonly string[];
  /** El modelo viene sin colores (todo gris): se pinta por la forma de cada pieza. */
  pintar?: { cuerpo: number };
  /** 1 o -1: la cara de adelante, cuando la regla automática se equivoca con el modelo. */
  frente?: 1 | -1;
  /** Traste donde el mástil se une al cuerpo (16 en estilo Stratocaster; más en las superstrat). */
  trasteUnion?: number;
  /** Reflejo del estudio (0–1). La Negra tiene mucho metal y con el valor normal (0.5) deslumbra. */
  entorno?: number;
  /**
   * Calibración medida en Blender sobre los vértices del modelo ya acomodado por `alinear`
   * (2026-12-20, `scripts/guitarras3d/`): centro de la cejuela (x, z), giro del mástil (rad), escala
   * (cejuela → puente, ajustada a los alambres de los trastes) y ancho del diapasón en la cejuela
   * y en el traste 12. Con esto las notas caen justo en su traste y su cuerda. Si cambia `alinear`,
   * hay que volver a medir.
   */
  calibre?: {
    cejuela: readonly [number, number];
    giro: number;
    escala: number;
    anchos: readonly [number, number];
  };
  /** Largo total real (m) y distancia de la punta del clavijero a la cejuela (m). */
  largo: number;
  cejuela: number;
}

export const MODELOS_GUITARRA: readonly ModeloGuitarra[] = [
  {
    id: 'renend',
    nombre: 'Negra clásica',
    autor: 'Renend Studio',
    ocultar: ['SM_Gitar_Cizikli'],
    frente: -1,
    entorno: 0.15,
    calibre: {
      cejuela: [0.02036, -0.01045],
      giro: 0.05209,
      escala: 0.83475,
      anchos: [0.05627, 0.07837],
    },
    largo: 0.99,
    cejuela: 0.24,
  },
  {
    id: 'kastorides',
    nombre: 'Azul',
    autor: 'Kastorides',
    frente: -1,
    calibre: {
      cejuela: [0.03882, -0.00359],
      giro: 0.02702,
      escala: 0.69257,
      anchos: [0.04497, 0.0558],
    },
    largo: 0.99,
    cejuela: 0.24,
  },
  {
    id: 'logan',
    nombre: 'Roja superstrat',
    autor: 'Logan_12352u',
    trasteUnion: 19,
    pintar: { cuerpo: 0xb3123c },
    frente: -1,
    calibre: {
      cejuela: [0.01961, -0.01528],
      giro: 0.0808,
      escala: 0.79521,
      anchos: [0.04906, 0.06342],
    },
    largo: 0.99,
    cejuela: 0.22,
  },
];

/** Mano realista para la mano translúcida (CC-BY-SA 4.0, Elena FF). */
export const MODELO_MANO = { id: 'mano', autor: 'Elena FF' } as const;
