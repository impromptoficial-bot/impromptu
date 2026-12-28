import { Button, Chips, Lcd, Switch } from '@impromptu/ui';
import { RotateCcw } from 'lucide-react';
import { esDeCuerdas, piezaDeNota } from '@impromptu/core';
import { textoConectar } from './Instrumento';
import { useLive } from './live';
import { practice, usePractice } from './practice';
import type { PracticeHand } from './practice';
import { useStudio } from './store';
import styles from './LivePanel.module.css';

const HANDS = [
  { value: 'both', label: 'Las dos' },
  { value: 'R', label: 'Derecha' },
  { value: 'L', label: 'Izquierda' },
] as const;

const NAMES = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
/** Nombre en español con octava (Do4 = do central). */
export const noteName = (pitch: number) => `${NAMES[pitch % 12]}${Math.floor(pitch / 12) - 1}`;

/**
 * Panel de la pestaña Tutorial (fase 7): qué se practica y cómo va. Manos, dedos y pedal son del
 * piano; los demás instrumentos tienen sus propias ayudas.
 */
export function TutorialPanel() {
  const { hand, wait, otherHandPlays, guia, waitingFor, stats, accuracy } = usePractice();
  const device = useLive((s) => s.device);
  const take = useStudio((s) => s.take);
  const instrumento = useStudio((s) => s.instrumento);
  const piano = instrumento === 'piano';
  const bateria = instrumento === 'drums';
  const nombre = (pitch: number) =>
    bateria ? (piezaDeNota(pitch)?.nombre ?? noteName(pitch)) : noteName(pitch);
  const settings = useStudio((s) => s.settings);
  const setSettings = useStudio((s) => s.setSettings);
  const show = (patch: Partial<typeof settings.show>) =>
    setSettings({ show: { ...settings.show, ...patch } });

  return (
    <>
      <section className={styles.seccion} aria-labelledby="practicar-titulo">
        <h2 id="practicar-titulo" className="ui-etiqueta">
          Practicar
        </h2>
        {!take && <p className="ui-secundario">Abre una pieza en el Estudio para practicarla.</p>}
        {piano ? (
          <Chips
            label="Mano que practicas"
            options={HANDS}
            value={hand}
            onChange={(v) => practice.set({ hand: v as PracticeHand })}
          />
        ) : (
          <Switch
            label="La app toca la pieza de guía"
            checked={guia}
            onChange={(v) => practice.set({ guia: v })}
          />
        )}
        {piano && hand !== 'both' && (
          <Switch
            label="La otra mano la toca la app"
            checked={otherHandPlays}
            onChange={(v) => practice.set({ otherHandPlays: v })}
          />
        )}
        <Switch
          label="Modo espera: avanza cuando tocas"
          checked={wait}
          onChange={(v) => practice.set({ wait: v })}
        />
        {wait && !device && (
          <p className="ui-secundario">
            Para que la app sepa qué tocas: Estudio, bloque Grabar, «{textoConectar(instrumento)}».
          </p>
        )}
        {wait && waitingFor.length > 0 && (
          <div role="status" className={styles.espera}>
            <span className="ui-secundario">Toca</span>
            <Lcd size="md">{waitingFor.map(nombre).join(' · ')}</Lcd>
          </div>
        )}
        {wait && stats && stats.done > 0 && (
          <div className={styles.precision}>
            <p className="ui-secundario" role="status">
              Precisión {Math.round((accuracy ?? 0) * 100)} % · {stats.done}{' '}
              {stats.done === 1 ? (bateria ? 'golpe' : 'acorde') : bateria ? 'golpes' : 'acordes'} ·{' '}
              {stats.wrong}{' '}
              {piano
                ? stats.wrong === 1
                  ? 'tecla equivocada'
                  : 'teclas equivocadas'
                : stats.wrong === 1
                  ? 'equivocación'
                  : 'equivocaciones'}
            </p>
            <Button icon={<RotateCcw />} onClick={() => practice.restart()}>
              Empezar de nuevo
            </Button>
          </div>
        )}
        <p className="ui-secundario">
          Para repetir una parte, arrástrala en la línea de tiempo y activa la repetición. La
          velocidad está abajo a la derecha.
        </p>
      </section>

      <section className={styles.seccion} aria-labelledby="ver-titulo">
        <h2 id="ver-titulo" className="ui-etiqueta">
          Ver
        </h2>
        {piano && (
          <>
            <Switch
              label="Números de dedo"
              checked={settings.show.fingers}
              onChange={(fingers) => show({ fingers })}
            />
            <Switch
              label="Nombres de las notas"
              checked={settings.show.noteNames}
              onChange={(noteNames) => show({ noteNames })}
            />
            <Switch
              label="Pedal grande"
              checked={settings.show.bigPedal === true}
              onChange={(bigPedal) => show({ bigPedal })}
            />
          </>
        )}
        {(instrumento === 'guitar' || instrumento === 'ukulele') && (
          <Switch
            label="Flechas de rasgueo"
            checked={settings.show.strums !== false}
            onChange={(strums) => show({ strums })}
          />
        )}
        {esDeCuerdas(instrumento) && settings.show.vista3d === true && (
          <Switch
            label="Acorde y tablatura al lado"
            checked={settings.show.panel3d !== false}
            onChange={(panel3d) => show({ panel3d })}
          />
        )}
        {bateria && (
          <Switch
            label="Baquetas (R, L)"
            checked={settings.show.sticking !== false}
            onChange={(sticking) => show({ sticking })}
          />
        )}
        <Switch
          label="Que suene el pulso"
          checked={!!settings.show.pulseSound}
          onChange={(pulseSound) => show({ pulseSound })}
        />
      </section>
    </>
  );
}
