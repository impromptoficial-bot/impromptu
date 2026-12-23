import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { Chips } from '@impromptu/ui';
import type { ChipsProps } from '@impromptu/ui';
import styles from './SettingsPanel.module.css';

const CLAVE = 'impromptu-ajustes-abiertos';
/** Lo que se ve la primera vez: el instrumento abierto y lo demás a un toque. */
const DE_ENTRADA = ['instrumento'];

function leerAbiertas(): string[] {
  try {
    const guardado: unknown = JSON.parse(localStorage.getItem(CLAVE) ?? 'null');
    if (Array.isArray(guardado)) return guardado.filter((x) => typeof x === 'string');
  } catch {
    // Sin almacenamiento o con un valor dañado: se empieza de cero.
  }
  return DE_ENTRADA;
}

function guardarAbierta(id: string, abierta: boolean): void {
  const otras = leerAbiertas().filter((x) => x !== id);
  try {
    localStorage.setItem(CLAVE, JSON.stringify(abierta ? [...otras, id] : otras));
  } catch {
    // Sin almacenamiento, solo se olvida al recargar.
  }
}

interface SeccionProps {
  id: string;
  titulo: string;
  /** Lo elegido ahora, para saberlo sin abrir la sección. */
  resumen?: string;
  children: ReactNode;
}

/** Sección del menú de ajustes que se abre y se cierra; recuerda cómo se dejó. */
export function Seccion({ id, titulo, resumen, children }: SeccionProps) {
  const [abierta, setAbierta] = useState(() => leerAbiertas().includes(id));
  const cuerpo = useId();
  return (
    <section className={styles.seccion}>
      <h2 className={styles.titulo}>
        <button
          type="button"
          className={styles.cabecera}
          aria-expanded={abierta}
          aria-controls={abierta ? cuerpo : undefined}
          onClick={() => {
            guardarAbierta(id, !abierta);
            setAbierta(!abierta);
          }}
        >
          <span className={styles.textos}>
            <span className={styles.nombre}>{titulo}</span>
            {resumen && <span className={styles.resumen}>{resumen}</span>}
          </span>
          <ChevronDown className={styles.flecha} aria-hidden="true" />
        </button>
      </h2>
      {abierta && (
        <div id={cuerpo} className={styles.cuerpo}>
          {children}
        </div>
      )}
    </section>
  );
}

/** Opciones con su nombre a la vista (el nombre accesible lo da el grupo de opciones). */
export function Opciones<T extends string>({
  titulo,
  ...chips
}: ChipsProps<T> & {
  /** Texto visible, si conviene más corto que el nombre accesible. */
  titulo?: string;
}) {
  return (
    <div className={styles.opciones}>
      <p className={styles.rotulo} aria-hidden="true">
        {titulo ?? chips.label}
      </p>
      <Chips {...chips} />
    </div>
  );
}
