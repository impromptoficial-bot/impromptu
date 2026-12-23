import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { CSSProperties } from 'react';
import {
  EFECTOS_BASE,
  ESTILOS_LISTOS,
  THEMES,
  capturarEstilo,
  coloresDe,
  esEseEstilo,
  ponerEstilo,
} from '@impromptu/render';
import type { EstiloVisual } from '@impromptu/render';
import { Button, Slider } from '@impromptu/ui';
import { useStudio } from './store';
import styles from './SettingsPanel.module.css';

const porciento = (v: number) => (v === 0 ? 'Apagado' : `${v} %`);

/** Dibujo pequeño de un estilo: notas con su color y su brillo sobre las teclas. */
function Muestra({ visual }: { visual: EstiloVisual }) {
  const [izquierda, derecha] = coloresDe(visual);
  const fondo = THEMES[visual.themeId]?.background ?? 0x111110;
  const variables = {
    '--mi': izquierda,
    '--md': derecha,
    '--fondo': `#${fondo.toString(16).padStart(6, '0')}`,
    '--brillo': `${Math.round((visual.estilo.resplandor / 200) * 14)}px`,
    '--luz': visual.estilo.lineaLuz / 200 + (visual.estilo.lineaLuz > 0 ? 0.3 : 0),
    '--teclas': 1 - (visual.estilo.penumbra / 100) * 0.75,
  } as CSSProperties;
  return (
    <span className={styles.escena} style={variables} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

/** Estilos de un toque (los de la app y los propios) y guardar el de ahora. */
export function EstilosPiano() {
  const settings = useStudio((s) => s.settings);
  const propios = useStudio((s) => s.estilosPropios);
  const { setSettings, guardarEstilo, borrarEstilo } = useStudio.getState();
  const [nombre, setNombre] = useState('');
  const poner = (v: EstiloVisual) => setSettings(ponerEstilo(useStudio.getState().settings, v));
  const boton = (id: string, texto: string, visual: EstiloVisual) => (
    <button
      key={id}
      type="button"
      className={styles.estilo}
      aria-pressed={esEseEstilo(settings, visual)}
      onClick={() => poner(visual)}
    >
      <Muestra visual={visual} />
      {texto}
    </button>
  );
  return (
    <>
      <div className={styles.estilos} role="group" aria-label="Estilos listos">
        {ESTILOS_LISTOS.map((e) => boton(e.id, e.nombre, e.visual))}
      </div>
      {propios.length > 0 && (
        <>
          <p className={styles.rotulo} aria-hidden="true">
            Mis estilos
          </p>
          <ul className={styles.propios} aria-label="Mis estilos">
            {propios.map((e) => (
              <li key={e.id}>
                {boton(e.id, e.nombre, e.visual)}
                <button
                  type="button"
                  className={styles.borrar}
                  aria-label={`Borrar el estilo ${e.nombre}`}
                  onClick={() => borrarEstilo(e.id)}
                >
                  <Trash2 aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      <form
        className={styles.guardar}
        onSubmit={(ev) => {
          ev.preventDefault();
          guardarEstilo(nombre, capturarEstilo(useStudio.getState().settings));
          setNombre('');
        }}
      >
        <label>
          Guardar el de ahora como
          <input
            value={nombre}
            maxLength={24}
            placeholder={`Mi estilo ${propios.length + 1}`}
            onChange={(ev) => setNombre(ev.target.value)}
          />
        </label>
        <Button type="submit">Guardar</Button>
      </form>
    </>
  );
}

/** Las barras de la luz: resplandor, sala a oscuras, línea y teclas. Solo en el piano. */
export function LuzPiano() {
  const settings = useStudio((s) => s.settings);
  const { setSettings } = useStudio.getState();
  const e = settings.estilo ?? {};
  const setEstilo = (patch: Partial<NonNullable<typeof settings.estilo>>) =>
    setSettings({ estilo: { ...settings.estilo, ...patch } });
  return (
    <>
      <Slider
        label="Resplandor"
        max={200}
        value={e.resplandor ?? EFECTOS_BASE.resplandor}
        onChange={(resplandor) => setEstilo({ resplandor })}
        format={porciento}
      />
      <Slider
        label="Sala a oscuras"
        max={100}
        value={e.penumbra ?? EFECTOS_BASE.penumbra}
        onChange={(penumbra) => setEstilo({ penumbra })}
        format={porciento}
      />
      <Slider
        label="Línea de luz sobre las teclas"
        max={200}
        value={e.lineaLuz ?? EFECTOS_BASE.lineaLuz}
        onChange={(lineaLuz) => setEstilo({ lineaLuz })}
        format={porciento}
      />
    </>
  );
}

/** Cómo se mueve el polvo de luz. */
export function PolvoDeLuz() {
  const settings = useStudio((s) => s.settings);
  const { setSettings } = useStudio.getState();
  const e = settings.estilo ?? {};
  return (
    <>
      <Slider
        label="Altura del polvo"
        min={20}
        max={200}
        value={e.polvoAltura ?? EFECTOS_BASE.polvoAltura}
        onChange={(polvoAltura) => setSettings({ estilo: { ...settings.estilo, polvoAltura } })}
        format={(v) => `${v} %`}
      />
      <Slider
        label="Remolino"
        max={200}
        value={e.polvoRemolino ?? EFECTOS_BASE.polvoRemolino}
        onChange={(polvoRemolino) => setSettings({ estilo: { ...settings.estilo, polvoRemolino } })}
        format={(v) => (v === 0 ? 'Sube derecho' : `${v} %`)}
      />
    </>
  );
}
