import type { VisualSettings } from './scene';

/**
 * Editor de efectos (pedido de Jacobo, con SeeMusic de referencia): un estilo junta el tema, la
 * forma y el color de las notas, la luz y las partículas. Se eligen de un toque, se ajustan con las
 * barras y se pueden guardar los propios.
 */
export interface EstiloVisual {
  themeId: string;
  effects: Pick<VisualSettings['effects'], 'noteStyle' | 'noteGlow' | 'keyGlow' | 'sparks'>;
  colors: VisualSettings['colors'];
  estilo: Required<
    Pick<
      NonNullable<VisualSettings['estilo']>,
      | 'colorUnico'
      | 'colorModo'
      | 'redondeo'
      | 'brilloInterno'
      | 'particulas'
      | 'resplandor'
      | 'penumbra'
      | 'lineaLuz'
      | 'polvoAltura'
      | 'polvoRemolino'
    >
  >;
}

export interface EstiloListo {
  id: string;
  nombre: string;
  visual: EstiloVisual;
}

/** Los valores de la luz y el polvo cuando no se ha tocado nada. PROVISIONAL(0i): los elige Jacobo. */
export const EFECTOS_BASE = {
  resplandor: 90,
  penumbra: 45,
  lineaLuz: 100,
  polvoAltura: 100,
  polvoRemolino: 100,
} as const;

type Cambios = {
  themeId?: string;
  effects?: Partial<EstiloVisual['effects']>;
  colors?: Partial<EstiloVisual['colors']>;
  estilo?: Partial<EstiloVisual['estilo']>;
};

const BASE: EstiloVisual = {
  themeId: 'medianoche',
  effects: { noteStyle: 'vidrio', noteGlow: 70, keyGlow: 80, sparks: 80 },
  colors: { right: '#FF9F1C', left: '#E8E4DC', unassigned: '#9A968C' },
  estilo: {
    colorUnico: null,
    colorModo: 'mano',
    redondeo: 30,
    brilloInterno: 60,
    particulas: 'ambas',
    ...EFECTOS_BASE,
  },
};

const listo = (id: string, nombre: string, c: Cambios): EstiloListo => ({
  id,
  nombre,
  visual: {
    themeId: c.themeId ?? BASE.themeId,
    effects: { ...BASE.effects, ...c.effects },
    colors: { ...BASE.colors, ...c.colors },
    estilo: { ...BASE.estilo, ...c.estilo },
  },
});

export const ESTILOS_LISTOS: readonly EstiloListo[] = [
  // El de la casa: es como abre la app, y sirve para volver al inicio.
  listo('ambar', 'Ámbar', { themeId: 'ambar' }),
  listo('neon', 'Neón rosa', {
    effects: { noteGlow: 100 },
    estilo: { colorUnico: '#FF4FD8', resplandor: 120, penumbra: 55, polvoRemolino: 130 },
  }),
  listo('esmeralda', 'Esmeralda', {
    effects: { noteStyle: 'bloque' },
    estilo: { colorUnico: '#1FE08A', penumbra: 55 },
  }),
  listo('aurora', 'Aurora', {
    effects: { noteStyle: 'gema', noteGlow: 90, sparks: 110 },
    colors: { right: '#2EE6FF', left: '#8A5CFF' },
    estilo: { penumbra: 60, polvoAltura: 130, polvoRemolino: 140 },
  }),
  listo('oro', 'Oro', {
    effects: { noteStyle: 'oro', keyGlow: 110 },
    estilo: { colorUnico: '#FFB43A', resplandor: 100, penumbra: 60 },
  }),
  listo('diamante', 'Diamante', {
    effects: { noteStyle: 'diamante', keyGlow: 60, sparks: 130 },
    estilo: {
      colorUnico: '#EAF1FF',
      resplandor: 80,
      penumbra: 60,
      lineaLuz: 60,
      polvoRemolino: 170,
      polvoAltura: 120,
    },
  }),
  listo('chispa', 'Chispa azul', {
    effects: { noteStyle: 'chispa', noteGlow: 110, sparks: 150 },
    estilo: { colorUnico: '#2EE6FF', resplandor: 130, penumbra: 60 },
  }),
  listo('limpio', 'Limpio', {
    themeId: 'ambar',
    effects: { noteStyle: 'satin', noteGlow: 20, keyGlow: 40, sparks: 0 },
    estilo: { particulas: 'ninguna', resplandor: 0, penumbra: 0, lineaLuz: 0 },
  }),
];

/** Lo que un estilo guarda de los ajustes de ahora. */
export function capturarEstilo(s: VisualSettings): EstiloVisual {
  const e = s.estilo ?? {};
  return {
    themeId: s.themeId,
    effects: {
      noteStyle: s.effects.noteStyle,
      noteGlow: s.effects.noteGlow,
      keyGlow: s.effects.keyGlow,
      sparks: s.effects.sparks,
    },
    colors: { ...s.colors },
    estilo: {
      colorUnico: e.colorUnico ?? null,
      colorModo: e.colorModo ?? 'mano',
      redondeo: e.redondeo ?? 30,
      brilloInterno: e.brilloInterno ?? 60,
      particulas: e.particulas ?? 'ambas',
      resplandor: e.resplandor ?? EFECTOS_BASE.resplandor,
      penumbra: e.penumbra ?? EFECTOS_BASE.penumbra,
      lineaLuz: e.lineaLuz ?? EFECTOS_BASE.lineaLuz,
      polvoAltura: e.polvoAltura ?? EFECTOS_BASE.polvoAltura,
      polvoRemolino: e.polvoRemolino ?? EFECTOS_BASE.polvoRemolino,
    },
  };
}

/** Los ajustes con un estilo puesto: lo que no es del estilo (guías, dedos, teclado) queda igual. */
export function ponerEstilo(s: VisualSettings, v: EstiloVisual): VisualSettings {
  return {
    ...s,
    themeId: v.themeId,
    effects: { ...s.effects, ...v.effects },
    colors: { ...v.colors },
    estilo: { ...s.estilo, ...v.estilo },
  };
}

/** ¿Los ajustes de ahora son exactamente los de este estilo? */
export function esEseEstilo(s: VisualSettings, v: EstiloVisual): boolean {
  const a = capturarEstilo(s);
  const igual = (x: object, y: object) =>
    Object.entries(x).every(([k, valor]) => valor === (y as Record<string, unknown>)[k]);
  return (
    a.themeId === v.themeId &&
    igual(a.effects, v.effects) &&
    igual(a.colors, v.colors) &&
    igual(a.estilo, v.estilo)
  );
}

/** Los dos colores que mejor muestran un estilo (para su botón). */
export function coloresDe(v: EstiloVisual): [string, string] {
  return v.estilo.colorUnico
    ? [v.estilo.colorUnico, v.estilo.colorUnico]
    : [v.colors.left, v.colors.right];
}
