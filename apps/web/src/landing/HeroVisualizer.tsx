import { DEFAULT_SETTINGS, Visualizer } from '@impromptu/render';
import type { VisualSettings } from '@impromptu/render';
import type { Take } from '@impromptu/core';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createDemoBateria, createDemoGuitarra, createDemoPiece } from './demo';
import styles from './HeroVisualizer.module.css';

/** Lo que muestra cada vista del fondo (pedido 66 de Jacobo: funciones e instrumentos). */
interface Vista {
  instrumento: string;
  detalle: string;
  pieza: () => Take;
  noteStyle: VisualSettings['effects']['noteStyle'];
  colores?: { right: string; left: string };
}

const VISTAS: readonly Vista[] = [
  { instrumento: 'Piano', detalle: 'Notas de vidrio', pieza: createDemoPiece, noteStyle: 'vidrio' },
  {
    instrumento: 'Guitarra',
    detalle: 'En perspectiva, con rasgueos',
    pieza: createDemoGuitarra,
    noteStyle: 'vidrio',
  },
  {
    instrumento: 'Batería',
    detalle: 'Golpes con baquetas R y L',
    pieza: createDemoBateria,
    noteStyle: 'vidrio',
  },
  { instrumento: 'Piano', detalle: 'Notas de oro', pieza: createDemoPiece, noteStyle: 'oro' },
  {
    instrumento: 'Piano',
    detalle: 'Gemas en colores Hielo',
    pieza: createDemoPiece,
    noteStyle: 'gema',
    colores: { right: '#6E9BEA', left: '#BFD8FF' },
  },
];

/** Cuánto dura el deslizar entre vistas (ms). */
const DESLIZAR = 260;

/**
 * Visualizador real de Impromptu de fondo en la portada. Pasa por instrumentos y estilos
 * (pedido 66): solo al terminar cada vuelta o con las flechas, deslizándose de una vista a otra.
 * Liviano: densidad de píxeles 1, sin humo, y se pausa si no se ve o si la pestaña está oculta.
 */
export function HeroVisualizer() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [indice, setIndice] = useState(0);
  const [fase, setFase] = useState<'quieta' | 'sale' | 'entra'>('quieta');
  const [direccion, setDireccion] = useState<1 | -1>(1);
  const pasar = useRef<(dir: 1 | -1) => void>(() => undefined);
  const aplicar = useRef<(i: number) => void>(() => undefined);

  // Estado que leen las flechas y el paso automático (siempre el de ahora, no el de un dibujo viejo).
  const actual = useRef({ indice: 0, ocupado: false });
  useEffect(() => {
    pasar.current = (dir) => {
      const a = actual.current;
      if (a.ocupado) return;
      a.ocupado = true;
      setDireccion(dir);
      setFase('sale');
      window.setTimeout(() => {
        a.indice = (a.indice + dir + VISTAS.length) % VISTAS.length;
        setIndice(a.indice);
        aplicar.current(a.indice);
        setFase('entra');
        window.setTimeout(() => {
          setFase('quieta');
          a.ocupado = false;
        }, 30);
      }, DESLIZAR);
    };
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let viz: Visualizer | null = null;
    let raf = 0;
    let visible = true;
    let alive = true;
    const piezas = new Map<number, Take>();
    const piezaDe = (i: number) => {
      let p = piezas.get(i);
      if (!p) {
        p = VISTAS[i]!.pieza();
        piezas.set(i, p);
      }
      return p;
    };
    let take = piezaDe(0);
    let start = performance.now();
    let cambiando = false;

    const ajustes = (i: number): VisualSettings => {
      const v = VISTAS[i]!;
      return {
        ...DEFAULT_SETTINGS,
        effects: {
          ...DEFAULT_SETTINGS.effects,
          noteStyle: v.noteStyle,
          sparks: 90,
          keyGlow: 110,
          noteGlow: 90,
          fallSpeed: 0.9,
        },
        colors: v.colores
          ? { ...DEFAULT_SETTINGS.colors, ...v.colores }
          : { ...DEFAULT_SETTINGS.colors },
        // Sin humo: es lo más pesado y el fondo debe correr fluido en cualquier equipo.
        estilo: { ...DEFAULT_SETTINGS.estilo, particulas: 'chispas' },
        show: { ...DEFAULT_SETTINGS.show, pedals: [] },
      };
    };
    aplicar.current = (i) => {
      take = piezaDe(i);
      start = performance.now();
      cambiando = false;
      if (!viz) return;
      viz.setTake(take);
      viz.setSettings(ajustes(i));
    };

    const loop = () => {
      raf = 0;
      if (!viz || !visible || document.hidden) return;
      const t = (performance.now() - start) / 1000;
      // Al terminar una vuelta, se desliza a la vista siguiente.
      if (t >= take.duration && !cambiando) {
        cambiando = true;
        pasar.current(1);
      }
      viz.render(Math.min(t, take.duration) + 0.0001);
      raf = requestAnimationFrame(loop);
    };
    const resume = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      resume();
    });
    observer.observe(host);
    document.addEventListener('visibilitychange', resume);

    const resize = new ResizeObserver(() => {
      const r = host.getBoundingClientRect();
      viz?.resize(Math.max(1, Math.floor(r.width)), Math.max(1, Math.floor(r.height)));
    });

    const r = host.getBoundingClientRect();
    Visualizer.create({
      width: Math.max(1, Math.floor(r.width)),
      height: Math.max(1, Math.floor(r.height)),
      // Pedido 66: con 1,5 el piano se trababa en equipos normales; el fondo va detrás de un velo.
      resolution: 1,
    })
      .then((v) => {
        if (!alive) return v.destroy();
        viz = v;
        v.canvas.className = styles.canvas ?? '';
        v.canvas.setAttribute('aria-hidden', 'true');
        host.appendChild(v.canvas);
        v.setTake(take);
        v.setSettings(ajustes(0));
        resize.observe(host);
        resume();
      })
      .catch(() => undefined); // sin WebGL: queda el fondo carbón

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener('visibilitychange', resume);
      viz?.canvas.remove();
      viz?.destroy();
    };
  }, []);

  const vista = VISTAS[indice]!;
  return (
    <>
      <div ref={hostRef} className={styles.host} data-fase={fase} data-dir={direccion} />
      <div className={styles.controles} role="group" aria-label="Vistas del fondo">
        <button
          type="button"
          className={styles.flecha}
          aria-label="Vista anterior"
          onClick={() => pasar.current(-1)}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <p className={styles.rotulo} aria-live="polite">
          <span className="ui-etiqueta">{vista.instrumento}</span>
          <span>{vista.detalle}</span>
        </p>
        <button
          type="button"
          className={styles.flecha}
          aria-label="Vista siguiente"
          onClick={() => pasar.current(1)}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
