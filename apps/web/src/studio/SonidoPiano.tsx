import { useAudio } from './audio';
import { Opciones } from './SeccionAjustes';

/** Sustain de panel (s): para quien no tiene pedal. Ver Piano.panelSustain. */
const PANEL_SUSTAIN = [
  { value: '0', label: 'Apagado' },
  { value: '1', label: 'Corto' },
  { value: '2.5', label: 'Medio' },
  { value: '4', label: 'Largo' },
] as const;

const CALIDADES = [
  { value: 'normal', label: 'Normal' },
  { value: 'alta', label: 'Alta' },
  { value: 'maxima', label: 'Máxima' },
] as const;

const SONIDOS = [
  { value: 'estudio', label: 'Estudio (FLAC)' },
  { value: 'clasico', label: 'Ligero (MP3)' },
] as const;

/** Lo elegido para el piano, en una línea (resumen de la sección cerrada). */
export function useResumenPiano(): string {
  const calidad = useAudio((s) => s.calidad);
  const sonido = useAudio((s) => s.sonido);
  const nombre = CALIDADES.find((c) => c.value === calidad)?.label;
  return `${sonido === 'estudio' ? 'Estudio' : 'Ligero'} · Calidad ${nombre?.toLowerCase()}`;
}

/** Calidad del piano (pedido 33): más capas de fuerza para quien toca en serio. */
export function CalidadDelPiano() {
  const calidad = useAudio((s) => s.calidad);
  const status = useAudio((s) => s.status);
  const progress = useAudio((s) => s.progress);
  const sonido = useAudio((s) => s.sonido);
  const disponible = useAudio((s) => s.estudioDisponible);
  // Pedido 69: el mismo piano en calidad de estudio (sin pérdida, con el ruido del apagador).
  const megas = { normal: 47, alta: 75, maxima: 150 }[calidad];
  return (
    <>
      <Opciones
        label="Sonido del piano"
        options={SONIDOS}
        value={sonido}
        onChange={(v) => useAudio.getState().setSonido(v)}
      />
      <p className="ui-secundario">
        {sonido === 'estudio'
          ? disponible === false
            ? 'El piano de estudio todavía no está publicado para esta versión: suena el ligero.'
            : `Salamander Grand Piano original, sin pérdida y con el ruido de los apagadores (unos ${megas} MB con esta calidad).`
          : 'La versión en MP3 de siempre: baja más rápido.'}
      </p>
      <Opciones
        label="Calidad del piano"
        options={CALIDADES}
        value={calidad}
        onChange={(c) => useAudio.getState().setCalidad(c)}
      />
      <p className="ui-secundario" role="status">
        {status === 'loading'
          ? `Descargando el piano… ${Math.round(progress * 100)} %`
          : sonido === 'estudio' && disponible !== false
            ? 'Capas de fuerza: Normal 5, Alta 8, Máxima las 16 (todos los matices entre suave y fuerte).'
            : calidad === 'normal'
              ? '5 capas de fuerza (unos 30 MB). Alta: 8 capas (48 MB); Máxima: las 16 (96 MB), más matices entre suave y fuerte.'
              : calidad === 'alta'
                ? '8 capas de fuerza (unos 48 MB): más matices entre suave y fuerte.'
                : 'Las 16 capas del Salamander (unos 96 MB): todos los matices. Se baja una vez.'}
      </p>
    </>
  );
}

/** Sustain sin pedal: cada nota se apaga sola al soltarla, como el botón SUSTAIN del Yamaha. */
export function PanelSustain() {
  const panelSustain = useAudio((s) => s.panelSustain);
  const setPanelSustain = useAudio((s) => s.setPanelSustain);
  const value = PANEL_SUSTAIN.find((o) => Number(o.value) === panelSustain)?.value ?? '0';
  return (
    <>
      <Opciones
        label="Sustain sin pedal"
        options={PANEL_SUSTAIN}
        value={value}
        onChange={(v) => setPanelSustain(Number(v))}
      />
      <p className="ui-secundario">
        Para quien no tiene pedal: cada nota sigue sonando un rato al soltarla y se apaga sola, sin
        saturar. Suena al tocar y al exportar.
      </p>
    </>
  );
}
