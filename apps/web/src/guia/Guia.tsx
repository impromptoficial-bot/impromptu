import { Button, IconButton } from '@impromptu/ui';
import { Compass, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { useStudio } from '../studio/store';
import { abrirEjemplo } from './ejemplo';
import { lugarTarjeta } from './lugar';
import type { Caja } from './lugar';
import { pasosDe } from './pasos';
import styles from './Guia.module.css';

/**
 * Guía del estudio (Jacobo, 2026-12-25): va paso a paso por la pantalla iluminando cada parte de
 * verdad. No bloquea nada: lo iluminado (y lo demás) se puede usar mientras tanto.
 */
const CLAVE = 'impromptu-guia';

export function guiaVista(): boolean {
  try {
    return localStorage.getItem(CLAVE) !== null;
  } catch {
    return true;
  }
}
export function marcarGuiaVista(): void {
  try {
    localStorage.setItem(CLAVE, 'vista');
  } catch {
    // Sin almacenamiento: se ofrecerá otra vez.
  }
}

/** Ofrecimiento de la primera vez. Va dentro del panel: no tapa nada. */
export function OfertaGuia({ onVer, onNo }: { onVer: () => void; onNo: () => void }) {
  return (
    <section className={styles.oferta} aria-label="Guía del estudio">
      <p>
        <Compass aria-hidden="true" /> <strong>¿Primera vez aquí?</strong>
      </p>
      <p className="ui-secundario">Te muestro cada botón en su sitio. Son dos minutos.</p>
      <div className={styles.acciones}>
        <Button onClick={onVer}>Ver la guía</Button>
        <Button onClick={onNo}>Ahora no</Button>
      </div>
    </section>
  );
}

/** La parte de la pantalla de un paso, si está a la vista. */
function buscar(selector: string): HTMLElement | null {
  const el = document.querySelector<HTMLElement>(selector);
  return el && el.getClientRects().length > 0 ? el : null;
}

export function Guia({ onClose }: { onClose: () => void }) {
  const instrumento = useStudio((s) => s.instrumento);
  const hayPieza = useStudio((s) => s.take !== null);
  const pasos = useMemo(() => pasosDe(instrumento), [instrumento]);
  const [indice, setIndice] = useState(0);
  const [marca, setMarca] = useState<Caja | null>(null);
  const [lugar, setLugar] = useState<{ x: number; y: number } | null>(null);
  const [error, setError] = useState(false);
  const tarjeta = useRef<HTMLDivElement>(null);
  const siguiente = useRef<HTMLButtonElement>(null);
  const paso = pasos[indice]!;
  const ultimo = indice === pasos.length - 1;

  /** Avanza o retrocede hasta el próximo paso cuya parte esté a la vista. */
  const mover = (d: 1 | -1) => {
    let i = indice + d;
    while (pasos[i] && !buscar(pasos[i]!.busca)) i += d;
    if (pasos[i]) setIndice(i);
    else if (d === 1) onClose();
  };

  // El foco entra a la guía al empezar y vuelve a donde estaba al cerrarla. Espera a que la
  // tarjeta tenga lugar: mientras está oculta no puede recibir el foco.
  const visible = lugar !== null;
  useEffect(() => {
    if (!visible) return;
    const antes = document.activeElement as HTMLElement | null;
    siguiente.current?.focus();
    return () => {
      if (antes?.isConnected) antes.focus();
    };
  }, [visible]);

  // Sigue a su parte de la pantalla aunque se mueva (al abrir una pieza cambian los paneles).
  useLayoutEffect(() => {
    const el = buscar(paso.busca);
    const alto = el ? el.getBoundingClientRect().height > window.innerHeight * 0.4 : false;
    el?.scrollIntoView({ block: alto ? 'start' : 'nearest', inline: 'nearest' });
    let previo = '';
    const medir = () => {
      const r = buscar(paso.busca)?.getBoundingClientRect();
      const t = tarjeta.current?.getBoundingClientRect();
      if (!t) return;
      const pantalla = { width: window.innerWidth, height: window.innerHeight };
      // Solo lo que se ve: un panel con desplazamiento puede seguir por fuera de la pantalla.
      const x = Math.max(4, (r?.x ?? 0) - 4);
      const y = Math.max(4, (r?.y ?? 0) - 4);
      const caja = r && {
        x,
        y,
        width: Math.min(pantalla.width - 4, r.right + 4) - x,
        height: Math.min(pantalla.height - 4, r.bottom + 4) - y,
      };
      const clave = JSON.stringify([caja, t.width, t.height, pantalla]);
      if (clave === previo) return;
      previo = clave;
      setMarca(caja ?? null);
      setLugar(
        lugarTarjeta(caja ?? { x: pantalla.width / 2, y: 0, width: 0, height: 0 }, t, pantalla),
      );
    };
    medir();
    const id = window.setInterval(medir, 150);
    window.addEventListener('resize', medir);
    return () => {
      window.clearInterval(id);
      window.removeEventListener('resize', medir);
    };
  }, [paso]);

  // Esc cierra la guía, salvo que haya algo abierto encima (exportar, elegir instrumento).
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      const foco = document.activeElement;
      const libre = foco === document.body || tarjeta.current?.contains(foco);
      if (e.key === 'Escape' && libre) onClose();
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [onClose]);

  const ejemplo = async () => {
    try {
      const { take, notices } = await abrirEjemplo(instrumento);
      useStudio.getState().open(take, notices);
      setError(false);
      siguiente.current?.focus();
    } catch {
      setError(true);
    }
  };

  return (
    <>
      {marca && (
        <div
          className={styles.marca}
          aria-hidden="true"
          style={{ left: marca.x, top: marca.y, width: marca.width, height: marca.height }}
        />
      )}
      <div
        ref={tarjeta}
        role="dialog"
        aria-labelledby="guia-titulo"
        aria-describedby="guia-texto"
        className={styles.tarjeta}
        data-paso={paso.id}
        style={
          (lugar
            ? { transform: `translate(${lugar.x}px, ${lugar.y}px)` }
            : { visibility: 'hidden' }) as CSSProperties
        }
      >
        <div className={styles.cabeza}>
          <span className="ui-etiqueta">
            {indice + 1} de {pasos.length}
          </span>
          <IconButton label="Cerrar la guía" icon={<X />} onClick={onClose} />
        </div>
        <div aria-live="polite">
          <h2 id="guia-titulo">{paso.titulo}</h2>
          <p id="guia-texto">{paso.texto}</p>
        </div>
        {error && (
          <p role="alert" className="ui-secundario">
            No se pudo abrir el ejemplo. Abre un MIDI tuyo y sigue.
          </p>
        )}
        {paso.ejemplo && !hayPieza && (
          <Button onClick={() => void ejemplo()}>Abrir una de ejemplo</Button>
        )}
        <div className={styles.acciones}>
          {indice > 0 && <Button onClick={() => mover(-1)}>Anterior</Button>}
          <Button ref={siguiente} variant="primary" onClick={() => (ultimo ? onClose() : mover(1))}>
            {ultimo ? 'Terminar' : 'Siguiente'}
          </Button>
        </div>
      </div>
    </>
  );
}
