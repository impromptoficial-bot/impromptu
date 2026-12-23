import type { OpcionesVideo3D } from '@impromptu/export';
import type { Instrument } from '@impromptu/core';
import type { VisualSettings } from '@impromptu/render';

/**
 * Pedido 63: si el estudio muestra la guitarra o el bajo en 3D, el video (y su vista previa)
 * salen igual, con la misma guitarra, cámara, intro, mano y neón. Si no, null: el visualizador.
 */
export function opcionesVideo3D(
  settings: VisualSettings,
  instrumento: Instrument,
): OpcionesVideo3D | null {
  const { show } = settings;
  if (show.vista3d !== true || (instrumento !== 'guitar' && instrumento !== 'bass')) return null;
  const modelo = show.modelo3d ?? 'renend';
  return {
    modelo: modelo === 'provisional' ? null : modelo,
    base: `${import.meta.env.BASE_URL}modelos3d/`,
    camara: show.camara3d ?? 'baja',
    intro: show.intro3d !== false,
    mano: show.mano3d === true,
    neon: show.neon3d !== false,
    rasgueos: show.strums !== false,
    panel: show.panel3d !== false,
  };
}
