import { hexAHsl, hslAHex } from '@impromptu/render';
import { useEffect, useRef, useState } from 'react';
import styles from './ColorField.module.css';

interface Props {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}

const PARTES = [
  { k: 'h', nombre: 'Tono', max: 360 },
  { k: 's', nombre: 'Saturación', max: 100 },
  { k: 'l', nombre: 'Luz', max: 100 },
] as const;

/**
 * Selector de color que no traba la pantalla: el selector nativo dispara decenas de
 * cambios por segundo al arrastrar; aquí se muestran al instante pero se aplican al
 * estudio como mucho una vez por cuadro. Pedido 65 (como SeeMusic): también con números de
 * tono, saturación y luz (H, S, L) para escribir un color exacto.
 */
export function ColorField({ label, value, onChange }: Props) {
  const [local, setLocal] = useState(value);
  const pending = useRef<string | null>(null);
  const frame = useRef(0);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });
  // Si el color cambia desde fuera (por ejemplo, al elegir otro tema), se adopta.
  const [prev, setPrev] = useState(value);
  if (prev !== value) {
    setPrev(value);
    setLocal(value);
  }
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const aplicar = (hex: string) => {
    setLocal(hex);
    pending.current = hex;
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      if (pending.current) onChangeRef.current(pending.current);
    });
  };
  const hsl = hexAHsl(local);

  return (
    <div className={styles.campo}>
      <label>
        <input type="color" value={local} onChange={(e) => aplicar(e.target.value.toUpperCase())} />
        {label}
      </label>
      <details className={styles.numeros}>
        <summary aria-label={`Números de ${label}`}>H S L</summary>
        <div className={styles.fila}>
          {PARTES.map((p) => (
            <label key={p.k} className={styles.parte}>
              <span aria-hidden="true">{p.k.toUpperCase()}</span>
              <input
                type="number"
                min={0}
                max={p.max}
                value={hsl[p.k]}
                aria-label={`${p.nombre} de ${label}`}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  if (!Number.isFinite(n)) return;
                  aplicar(hslAHex({ ...hsl, [p.k]: Math.max(0, Math.min(p.max, n)) }));
                }}
              />
            </label>
          ))}
        </div>
      </details>
    </div>
  );
}
