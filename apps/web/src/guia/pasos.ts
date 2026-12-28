import type { Instrument } from '@impromptu/core';

/** Un paso de la guía: qué parte de la pantalla ilumina y qué dice de ella. */
export interface Paso {
  id: string;
  /** Parte de la pantalla que se ilumina (`data-guia`). Si no está a la vista, el paso se salta. */
  busca: string;
  titulo: string;
  texto: string;
  /** Ofrece abrir la pieza de ejemplo si todavía no hay ninguna abierta. */
  ejemplo?: boolean;
}

const guia = (id: string) => `[data-guia="${id}"]`;

const AJUSTES: Record<Instrument, string> = {
  piano:
    'Aquí cambias cómo se ve: estilos listos, colores de cada mano, brillo, pedales y números de dedo. Cada sección se abre al tocarla.',
  guitar:
    'Aquí pasas del mástil plano a la guitarra en 3D, eliges el modelo, la afinación, la mano que toca y el sonido.',
  bass: 'Aquí pasas del mástil plano al bajo en 3D y eliges la afinación, la mano que toca y el sonido.',
  ukulele:
    'Aquí pasas del mástil plano al ukelele en 3D y eliges la afinación, la mano que rasguea y el sonido.',
  drums:
    'Aquí eliges entre carriles, batería real y batería en 3D, armas tu batería pieza por pieza y muestras con qué mano va cada golpe.',
};
const EDITAR: Record<Instrument, string> = {
  piano:
    'Las notas caen sobre el teclado. Toca una para moverla, borrarla o cambiarle la mano y el dedo; arrastra un recuadro para elegir varias.',
  guitar:
    'Cada nota cae en su cuerda y su traste. En el mástil plano, toca una para moverla, alargarla o borrarla.',
  bass: 'Cada nota cae en su cuerda y su traste. En el mástil plano, toca una para moverla, alargarla o borrarla.',
  ukulele:
    'Cada nota cae en su cuerda y su traste. En el mástil plano, toca una para moverla, alargarla o borrarla.',
  drums:
    'Cada golpe cae en su pieza y tiene su forma: tambor, platillo o bombo. En los carriles, toca uno para moverlo, borrarlo o pasarlo a otra pieza.',
};
const PRACTICAR: Record<Instrument, string> = {
  piano:
    'Practica con tu teclado conectado: la app espera a que toques la nota correcta. Puedes estudiar una mano mientras la app toca la otra.',
  guitar:
    'La app espera a que toques la nota correcta. Conecta tu instrumento o un teclado MIDI y baja la velocidad si va muy rápido.',
  bass: 'La app espera a que toques la nota correcta. Conecta tu instrumento o un teclado MIDI y baja la velocidad si va muy rápido.',
  ukulele:
    'La app espera a que toques la nota correcta. Conecta tu instrumento o un teclado MIDI y baja la velocidad si va muy rápido.',
  drums:
    'La app espera a que le des a la pieza correcta. Conecta tu batería electrónica y baja la velocidad si va muy rápido.',
};
const HOJA: Record<Instrument, readonly [string, string]> = {
  piano: ['La partitura', 'Se escribe sola en dos pentagramas'],
  guitar: ['La tablatura', 'Se escribe sola, con pentagrama y tablatura'],
  bass: ['La tablatura', 'Se escribe sola, con pentagrama y tablatura de 4 cuerdas'],
  ukulele: ['La tablatura', 'Se escribe sola, con pentagrama y tablatura de 4 cuerdas'],
  drums: ['La partitura de batería', 'Se escribe sola, con el símbolo de cada pieza'],
};

/** La guía del estudio para un instrumento: solo habla de lo que ese instrumento tiene. */
export function pasosDe(instrumento: Instrument): Paso[] {
  const [hoja, comoSeEscribe] = HOJA[instrumento];
  return [
    {
      id: 'instrumento',
      busca: guia('instrumento'),
      titulo: 'Tu instrumento',
      texto:
        'Con este botón cambias entre piano, guitarra, bajo, ukelele y batería. Cada uno guarda su propia pieza abierta.',
    },
    {
      id: 'grabar',
      busca: guia('grabar'),
      titulo: 'Grabar lo que tocas',
      texto:
        'Conecta tu instrumento por USB, o toca cerca del micrófono y la app escribe las notas por ti.',
    },
    {
      id: 'abrir',
      busca: guia('abrir'),
      titulo: 'Abrir una pieza',
      texto:
        'Abre un archivo MIDI, o convierte una canción en notas. ¿No tienes nada a mano? Abre una de ejemplo.',
      ejemplo: true,
    },
    {
      id: 'reproducir',
      busca: guia('reproducir'),
      titulo: 'Reproducir',
      texto: 'Dale a reproducir para verla caer y oírla. También sirve la barra espaciadora.',
      ejemplo: true,
    },
    { id: 'lienzo', busca: guia('lienzo'), titulo: 'Las notas', texto: EDITAR[instrumento] },
    {
      id: 'linea',
      busca: guia('linea'),
      titulo: 'Ir a un momento y repetirlo',
      texto:
        'Toca la línea de tiempo para saltar a otro momento. Arrastra sobre ella para marcar un pedazo y que se repita.',
    },
    {
      id: 'velocidad',
      busca: guia('velocidad'),
      titulo: 'Más lento o más rápido',
      texto: 'Cambia la velocidad sin cambiar el tono. Sirve para estudiar un pasaje difícil.',
    },
    {
      id: 'ajustes',
      busca: guia('ajustes'),
      titulo: 'Cómo se ve y cómo suena',
      texto: AJUSTES[instrumento],
    },
    {
      id: 'practicar',
      busca: '#app-tab-tutorial',
      titulo: 'Practicar la pieza',
      texto: PRACTICAR[instrumento],
    },
    {
      id: 'hoja',
      busca: '#app-tab-partitura',
      titulo: hoja,
      texto: `${comoSeEscribe}. Puedes corregirla y guardarla en PDF o MusicXML.`,
    },
    {
      id: 'exportar',
      busca: guia('exportar'),
      titulo: 'Exportar el video',
      texto:
        'Elige horizontal, vertical o cuadrado y sale un MP4 listo para tus redes. Puedes seguir usando la app mientras se arma.',
    },
    {
      id: 'ayuda',
      busca: guia('ayuda'),
      titulo: 'Eso es todo',
      texto: 'Cuando quieras repetir la guía, está en este botón. Ahora te toca a ti.',
    },
  ];
}
