import { describe, expect, it } from 'vitest';
import {
  ESTILOS_LISTOS,
  capturarEstilo,
  coloresDe,
  esEseEstilo,
  ponerEstilo,
} from './estilos-listos';
import type { VisualSettings } from './scene';
import { THEMES } from './themes';

const ajustes = {
  themeId: 'ambar',
  layout: 'visualizer',
  effects: {
    sparks: 80,
    keyGlow: 80,
    fallSpeed: 1.4,
    octaveGuides: false,
    noteGlow: 70,
    noteStyle: 'vidrio',
    beatGuides: true,
  },
  show: { fingers: true, noteNames: false, pedals: ['sustain'] },
  colors: { right: '#FF9F1C', left: '#E8E4DC', unassigned: '#9A968C' },
  estilo: { colorUnico: null, redondeo: 30, elevacion: 0.1, teclado: 'realista' },
} as VisualSettings;

describe('estilos listos', () => {
  it('los ajustes de fábrica son el estilo Ámbar', () => {
    expect(ESTILOS_LISTOS.filter((e) => esEseEstilo(ajustes, e.visual)).map((e) => e.id)).toEqual([
      'ambar',
    ]);
  });

  it('poner un estilo lo deja marcado a él y a ningún otro', () => {
    for (const e of ESTILOS_LISTOS) {
      const s = ponerEstilo(ajustes, e.visual);
      expect(ESTILOS_LISTOS.filter((x) => esEseEstilo(s, x.visual)).map((x) => x.id)).toEqual([
        e.id,
      ]);
      expect(THEMES[e.visual.themeId]).toBeDefined();
    }
  });

  it('no toca lo que no es del estilo', () => {
    const s = ponerEstilo(ajustes, ESTILOS_LISTOS[3]!.visual);
    expect(s.effects.fallSpeed).toBe(1.4);
    expect(s.effects.octaveGuides).toBe(false);
    expect(s.show).toBe(ajustes.show);
    expect(s.estilo?.elevacion).toBe(0.1);
  });

  it('guardar y volver a poner da el mismo estilo', () => {
    const s = ponerEstilo(ajustes, ESTILOS_LISTOS[1]!.visual);
    const mio = capturarEstilo({ ...s, estilo: { ...s.estilo, resplandor: 33 } });
    expect(mio.estilo.resplandor).toBe(33);
    expect(esEseEstilo(ponerEstilo(ajustes, mio), mio)).toBe(true);
    expect(coloresDe(mio)).toEqual(['#FF4FD8', '#FF4FD8']);
  });
});
