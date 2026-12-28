import {
  CAMPANA_RIDE,
  HIHAT_ABIERTO,
  afinacionDe,
  asignarTrastes,
  createNoteEvent,
  createTake,
  createTrack,
  esDeCuerdas,
  fitKeyboardRange,
  piezaDeNota,
} from '@impromptu/core';
import type { Instrument, InstrumentoCuerdas, NoteEvent, PedalEvent, Take } from '@impromptu/core';
import { spell } from './key';
import { esCompuesto } from './score';
import type { Score, ScoreEvent } from './score';

/**
 * Pedal con línea (moderno y legible con cambios rápidos): "Ped." al pisar, línea mientras está
 * abajo, muesca en cada cambio y gancho al soltar.
 */
const pedalXml = (type: 'start' | 'stop' | 'change') =>
  `<pedal type="${type}" line="yes" sign="${type === 'start' ? 'yes' : 'no'}"/></direction-type>`;

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Lo que cambia por instrumento al escribir cada nota. */
interface Escritura {
  /** <pitch> o <unpitched> de una altura. */
  altura?: (p: number) => string;
  /** <notehead> (por ejemplo, cruz en los platillos). */
  cabeza?: (p: number) => string;
  /** Hacia dónde van las plicas; sin esto, lo decide el programa que la dibuja. */
  plica?: 'up' | 'down';
  /** <instrument> de la nota (cada pieza de la batería es un instrumento de la parte). */
  instrumento?: (p: number) => string;
  /** Contenido de <technical> (cuerda y traste en la tablatura). `i`: cuál del acorde es. */
  tecnica?: (p: number, i: number) => string;
  /** Lo que va en <notations> antes de <technical> (el deslizado). */
  notacion?: (p: number, i: number) => string;
}

/** Pedido 56: la técnica de guitarra dentro de <technical> (MusicXML 4). */
function tecnicaXml(t: string | undefined): string {
  switch (t) {
    case 'bend':
      return '<bend><bend-alter>1</bend-alter></bend>';
    case 'hammer':
      return '<hammer-on type="stop">H</hammer-on>';
    case 'pull':
      return '<pull-off type="stop">P</pull-off>';
    case 'tap':
      return '<tap>T</tap>';
    default:
      return '';
  }
}

/** Cuántas barras lleva cada figura. */
const NIVELES: Partial<Record<ScoreEvent['type'], number>> = { eighth: 1, '16th': 2 };

/**
 * Las barras que unen corcheas y semicorcheas del mismo pulso (`pulso`, en divisiones: 12, o 18
 * en 6/8). Devuelve el <beam> de cada figura; vacío si va suelta, con su corchete.
 */
export function barrasDe(eventos: readonly ScoreEvent[], pulso: number): string[] {
  const nivel = (e: ScoreEvent) => (e.pitches.length > 0 ? (NIVELES[e.type] ?? 0) : 0);
  const out = eventos.map(() => '');
  let i = 0;
  while (i < eventos.length) {
    const parte = Math.floor(eventos[i]!.start / pulso);
    let fin = i;
    while (
      fin < eventos.length &&
      nivel(eventos[fin]!) > 0 &&
      Math.floor(eventos[fin]!.start / pulso) === parte
    )
      fin++;
    if (fin - i >= 2)
      for (let k = i; k < fin; k++)
        for (let n = 1; n <= nivel(eventos[k]!); n++) {
          const antes = k > i && nivel(eventos[k - 1]!) >= n;
          const luego = k < fin - 1 && nivel(eventos[k + 1]!) >= n;
          const tipo = antes
            ? luego
              ? 'continue'
              : 'end'
            : luego
              ? 'begin'
              : k > i
                ? 'backward hook'
                : 'forward hook';
          out[k] += `<beam number="${n}">${tipo}</beam>`;
        }
    i = Math.max(fin, i + 1);
  }
  return out;
}

/** Las notas de un pentagrama en un compás, con sus barras. */
function pentagramaXml(
  eventos: readonly ScoreEvent[],
  staff: 1 | 2,
  score: Score,
  escritura: Escritura = {},
): string[] {
  const barras = barrasDe(eventos, esCompuesto(score.time) ? 18 : 12);
  return eventos.map((e, i) => noteXml(e, staff, score.fifths, escritura, barras[i]));
}

function noteXml(
  e: ScoreEvent,
  staff: 1 | 2,
  fifths: number,
  escritura: Escritura = {},
  barra = '',
): string {
  const voice = staff === 1 ? 1 : 5;
  const common = (
    chord: boolean,
    pitch: string,
    tieStart: boolean,
    tieStop: boolean,
    cabeza = '',
    tecnica = '',
    notacion = '',
    instrumento = '',
  ) => {
    const ties = (tieStop ? '<tie type="stop"/>' : '') + (tieStart ? '<tie type="start"/>' : '');
    const tied = (tieStop ? '<tied type="stop"/>' : '') + (tieStart ? '<tied type="start"/>' : '');
    const tuplet = !chord && e.tuplet ? `<tuplet type="${e.tuplet}" bracket="yes"/>` : '';
    const tec = tecnica ? `<technical>${tecnica}</technical>` : '';
    const notations =
      tied || tuplet || notacion || tec
        ? `<notations>${tied}${tuplet}${notacion}${tec}</notations>`
        : '';
    return (
      `<note>${chord ? '<chord/>' : ''}${pitch}<duration>${e.duration}</duration>${ties}${instrumento}` +
      `<voice>${voice}</voice><type>${e.type}</type>${'<dot/>'.repeat(e.dots)}` +
      (e.triplet
        ? '<time-modification><actual-notes>3</actual-notes><normal-notes>2</normal-notes></time-modification>'
        : '') +
      (escritura.plica ? `<stem>${escritura.plica}</stem>` : '') +
      cabeza +
      `<staff>${staff}</staff>${chord ? '' : barra}${notations}</note>`
    );
  };
  if (e.pitches.length === 0) {
    const rest = e.wholeMeasure ? '<rest measure="yes"/>' : '<rest/>';
    return (
      `<note>${rest}<duration>${e.duration}</duration><voice>${voice}</voice>` +
      (e.wholeMeasure ? '' : `<type>${e.type}</type>${'<dot/>'.repeat(e.dots)}`) +
      (e.triplet && !e.wholeMeasure
        ? '<time-modification><actual-notes>3</actual-notes><normal-notes>2</normal-notes></time-modification>'
        : '') +
      `<staff>${staff}</staff>` +
      (e.tuplet ? `<notations><tuplet type="${e.tuplet}" bracket="yes"/></notations>` : '') +
      '</note>'
    );
  }
  return e.pitches
    .map((p, i) => {
      const { step, alter, octave } = spell(p, fifths);
      const pitch =
        escritura.altura?.(p) ??
        `<pitch><step>${step}</step>${alter ? `<alter>${alter}</alter>` : ''}<octave>${octave}</octave></pitch>`;
      return common(
        i > 0,
        pitch,
        e.tieStart,
        e.tieStop,
        escritura.cabeza?.(p) ?? '',
        escritura.tecnica?.(p, i) ?? '',
        escritura.notacion?.(p, i) ?? '',
        escritura.instrumento?.(p) ?? '',
      );
    })
    .join('');
}

/** Sonido de la parte (programa General MIDI, desde 1), para que otro programa la toque bien. */
const sonido = (nombre: string, programa: number) =>
  `<score-instrument id="P1-I1"><instrument-name>${nombre}</instrument-name></score-instrument>` +
  `<midi-instrument id="P1-I1"><midi-channel>1</midi-channel><midi-program>${programa}</midi-program></midi-instrument>`;

/** Cabecera común del MusicXML. */
function documento(score: Score, parte: string, compases: string[], sonidos: string): string {
  return (
    '<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n' +
    '<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">\n' +
    '<score-partwise version="4.0">' +
    `<work><work-title>${esc(score.title)}</work-title></work>` +
    '<identification><encoding><software>Impromptu</software></encoding></identification>' +
    `<part-list><score-part id="P1"><part-name>${parte}</part-name>${sonidos}</score-part></part-list>` +
    `<part id="P1">${compases.join('')}</part></score-partwise>\n`
  );
}

/** El tempo se anota en el pulso del compás: en 6/8, negra con puntillo. */
const metronomo = (score: Score) => {
  const compuesto = esCompuesto(score.time);
  return (
    '<direction placement="above"><direction-type><metronome><beat-unit>quarter</beat-unit>' +
    (compuesto ? '<beat-unit-dot/>' : '') +
    `<per-minute>${Math.round(compuesto ? score.bpm / 1.5 : score.bpm)}</per-minute></metronome></direction-type>` +
    `<staff>1</staff><sound tempo="${Math.round(score.bpm)}"/></direction>`
  );
};

const NOMBRES = ['C', 'C', 'D', 'D', 'E', 'F', 'F', 'G', 'G', 'A', 'A', 'B'];
const ALTERADAS = new Set([1, 3, 6, 8, 10]);

const PARTES: Readonly<Record<InstrumentoCuerdas, string>> = {
  guitar: 'Guitarra',
  bass: 'Bajo',
  ukulele: 'Ukelele',
};
/** Programas General MIDI: guitarra de acero, bajo con dedos y guitarra de nailon. */
const PROGRAMAS: Readonly<Record<InstrumentoCuerdas, number>> = {
  guitar: 26,
  bass: 34,
  ukulele: 25,
};
/** La guitarra y el bajo suenan una octava más abajo de lo escrito; el ukelele, donde se lee. */
const CLAVES: Readonly<Record<InstrumentoCuerdas, string>> = {
  guitar:
    '<clef number="1"><sign>G</sign><line>2</line><clef-octave-change>-1</clef-octave-change></clef>',
  bass: '<clef number="1"><sign>F</sign><line>4</line><clef-octave-change>-1</clef-octave-change></clef>',
  ukulele: '<clef number="1"><sign>G</sign><line>2</line></clef>',
};

/**
 * MusicXML de guitarra, bajo o ukelele (fase 9): pentagrama (la guitarra, en clave de sol octava baja) y, debajo, la
 * tablatura con cuerda y traste. Las posiciones son las de la pieza (lo que se ve caer); solo si
 * faltan, o si no caben en la afinación elegida, las busca el mismo algoritmo (`asignarTrastes`).
 */
function guitarraXml(
  score: Score,
  afinacion: readonly number[],
  instrumento: InstrumentoCuerdas,
  /** Solo la tablatura, sin el pentagrama de notas (pedido de Jacobo). */
  soloTab = false,
): string {
  const measureLength = Math.round(score.time[0] * (4 / score.time[1]) * score.divisions);
  // Cada nota de cada evento; un unísono en dos cuerdas son dos notas en la tablatura.
  const enTablatura = (e: ScoreEvent) =>
    e.pitches.flatMap((p) => {
      const ps = e.posiciones?.[p];
      return ps?.length ? ps.map((pos) => ({ pitch: p, ...pos })) : [{ pitch: p }];
    });
  const pseudo: NoteEvent[] = [];
  score.measures.forEach((m, mi) =>
    m.staves[0].forEach((e, ei) =>
      enTablatura(e).forEach((nota, k) => {
        const start = (mi * measureLength + e.start) / score.divisions;
        pseudo.push(
          createNoteEvent(
            { ...nota, start, end: start + 0.1, velocity: 80, origin: 'edit' },
            () => `${mi}-${ei}-${k}`,
          ),
        );
      }),
    ),
  );
  const pos = new Map(asignarTrastes(pseudo, afinacion).map((n) => [n.id, n]));
  // Ligados y deslizados van de una nota a la siguiente de la misma cuerda: marca dónde empiezan.
  const salidas = new Map<string, { tecnica: string; notacion: string }>();
  const ultimaEn = new Map<number, string>();
  score.measures.forEach((m, mi) =>
    m.staves[0].forEach((e, ei) => {
      const notas = enTablatura(e).map((n, k) => ({ ...n, id: `${mi}-${ei}-${k}` }));
      for (const n of notas) {
        const t = e.tecnicas?.[n.pitch];
        const cuerda = pos.get(n.id)?.string;
        const previa = cuerda === undefined ? undefined : ultimaEn.get(cuerda);
        if (!t || !previa) continue;
        if (t === 'hammer')
          salidas.set(previa, {
            tecnica: '<hammer-on type="start">H</hammer-on>',
            notacion: '',
          });
        if (t === 'pull')
          salidas.set(previa, { tecnica: '<pull-off type="start">P</pull-off>', notacion: '' });
        if (t.startsWith('slide'))
          salidas.set(previa, {
            tecnica: '',
            notacion: '<slide type="start" line-type="solid"/>',
          });
      }
      for (const n of notas) {
        const cuerda = pos.get(n.id)?.string;
        if (cuerda !== undefined) ultimaEn.set(cuerda, n.id);
      }
    }),
  );
  const lineas = afinacion.length;
  // Afinación en la tablatura: la línea 1 es la cuerda más grave.
  const afinacionXml = [...afinacion]
    .reverse()
    .map((p, i) => {
      const nombre = NOMBRES[p % 12]!;
      const alter = ALTERADAS.has(p % 12) ? '<tuning-alter>1</tuning-alter>' : '';
      return `<staff-tuning line="${i + 1}"><tuning-step>${nombre}</tuning-step>${alter}<tuning-octave>${Math.floor(p / 12) - 1}</tuning-octave></staff-tuning>`;
    })
    .join('');
  const compases = score.measures.map((m, mi) => {
    const attributes =
      mi === 0
        ? `<attributes><divisions>${score.divisions}</divisions>` +
          `<key><fifths>${score.fifths}</fifths><mode>${score.mode}</mode></key>` +
          `<time><beats>${score.time[0]}</beats><beat-type>${score.time[1]}</beat-type></time>` +
          (soloTab
            ? '<clef><sign>TAB</sign><line>5</line></clef>' +
              `<staff-details><staff-lines>${lineas}</staff-lines>${afinacionXml}</staff-details></attributes>`
            : '<staves>2</staves>' +
              CLAVES[instrumento] +
              '<clef number="2"><sign>TAB</sign><line>5</line></clef>' +
              `<staff-details number="2"><staff-lines>${lineas}</staff-lines>${afinacionXml}</staff-details></attributes>`) +
          metronomo(score)
        : '';
    const notas = pentagramaXml(m.staves[0], 1, score).join('');
    const tab = m.staves[0]
      .map((e, ei) => {
        const id = (k: number) => `${mi}-${ei}-${k}`;
        const tecnica = (p: number, k: number) => {
          const n = pos.get(id(k));
          return n?.string !== undefined
            ? `<string>${n.string}</string><fret>${n.fret}</fret>${tecnicaXml(e.tecnicas?.[p])}${salidas.get(id(k))?.tecnica ?? ''}`
            : '';
        };
        const notacion = (p: number, k: number) =>
          (e.tecnicas?.[p]?.startsWith('slide') ? '<slide type="stop" line-type="solid"/>' : '') +
          (salidas.get(id(k))?.notacion ?? '');
        const conUnisonos = { ...e, pitches: enTablatura(e).map((n) => n.pitch) };
        return noteXml(conUnisonos, soloTab ? 1 : 2, score.fifths, { tecnica, notacion });
      })
      .join('');
    if (soloTab) return `<measure number="${m.number}">${attributes}${tab}</measure>`;
    return (
      `<measure number="${m.number}">${attributes}${notas}` +
      `<backup><duration>${measureLength}</duration></backup>${tab}</measure>`
    );
  });
  const parte = PARTES[instrumento];
  return documento(score, parte, compases, sonido(parte, PROGRAMAS[instrumento]));
}

/**
 * Cabeza de cada golpe: cruz en los platillos, cruz en círculo en el hi-hat abierto, rombo en la
 * campana del ride, triángulo en el cencerro y cruz en el aro de la caja.
 */
function cabezaDe(nota: number): string {
  if (nota === HIHAT_ABIERTO) return 'circle-x';
  if (nota === CAMPANA_RIDE) return 'diamond';
  if (nota === 56) return 'triangle';
  if (nota === 37) return 'x';
  return piezaDeNota(nota)?.cruz ? 'x' : '';
}

/** MusicXML de batería (fase 9): pentagrama de percusión, cada pieza en su lugar y su cabeza. */
function bateriaXml(score: Score): string {
  const escritura: Escritura = {
    altura: (p) => {
      const pieza = piezaDeNota(p);
      return `<unpitched><display-step>${pieza?.paso ?? 'C'}</display-step><display-octave>${pieza?.octava ?? 5}</display-octave></unpitched>`;
    },
    cabeza: (p) => {
      const cabeza = cabezaDe(p);
      return cabeza ? `<notehead>${cabeza}</notehead>` : '';
    },
    instrumento: (p) => `<instrument id="P1-I${p}"/>`,
    // Batería en una sola voz: todas las plicas hacia arriba, como se lee siempre.
    plica: 'up',
  };
  // Dos golpes que se escriben igual en el mismo punto (dos toms de piso) son una sola cabeza.
  const sinRepetir = (e: ScoreEvent): ScoreEvent => {
    const vistas = new Set<string>();
    return {
      ...e,
      pitches: e.pitches.filter((p) => {
        const clave = escritura.altura!(p) + cabezaDe(p);
        return !vistas.has(clave) && vistas.add(clave);
      }),
    };
  };
  const usadas = [
    ...new Set(score.measures.flatMap((m) => m.staves[0].flatMap((e) => e.pitches))),
  ].sort((a, b) => a - b);
  // Con el número de cada pieza (MusicXML cuenta desde 1), otro programa toca la batería bien.
  const sonidos =
    usadas
      .map(
        (p) =>
          `<score-instrument id="P1-I${p}"><instrument-name>${piezaDeNota(p)?.nombre ?? `Golpe ${p}`}</instrument-name></score-instrument>`,
      )
      .join('') +
    usadas
      .map(
        (p) =>
          `<midi-instrument id="P1-I${p}"><midi-channel>10</midi-channel><midi-unpitched>${p + 1}</midi-unpitched></midi-instrument>`,
      )
      .join('');
  const compases = score.measures.map((m, mi) => {
    const attributes =
      mi === 0
        ? `<attributes><divisions>${score.divisions}</divisions><key><fifths>0</fifths></key>` +
          `<time><beats>${score.time[0]}</beats><beat-type>${score.time[1]}</beat-type></time>` +
          '<clef><sign>percussion</sign></clef></attributes>' +
          metronomo(score)
        : '';
    return `<measure number="${m.number}">${attributes}${pentagramaXml(m.staves[0].map(sinRepetir), 1, score, escritura).join('')}</measure>`;
  });
  return documento(score, 'Batería', compases, sonidos);
}

/**
 * MusicXML 4.0 (score-partwise) de la partitura. Piano: dos pentagramas; guitarra y bajo:
 * pentagrama y tablatura; batería: pentagrama de percusión.
 */
export function toMusicXml(
  score: Score,
  opciones: {
    instrument?: Instrument;
    afinacion?: readonly number[];
    soloTablatura?: boolean;
  } = {},
): string {
  const instrumento = opciones.instrument ?? 'piano';
  if (esDeCuerdas(instrumento))
    return guitarraXml(
      score,
      opciones.afinacion ?? afinacionDe(instrumento),
      instrumento,
      opciones.soloTablatura,
    );
  if (instrumento === 'drums') return bateriaXml(score);
  return pianoXml(score);
}

function pianoXml(score: Score): string {
  const measureLength = Math.round(score.time[0] * (4 / score.time[1]) * score.divisions);
  const measures = score.measures.map((m, idx) => {
    const attributes =
      idx === 0
        ? `<attributes><divisions>${score.divisions}</divisions>` +
          `<key><fifths>${score.fifths}</fifths><mode>${score.mode}</mode></key>` +
          `<time><beats>${score.time[0]}</beats><beat-type>${score.time[1]}</beat-type></time>` +
          '<staves>2</staves><clef number="1"><sign>G</sign><line>2</line></clef>' +
          '<clef number="2"><sign>F</sign><line>4</line></clef></attributes>' +
          metronomo(score)
        : '';
    const right = pentagramaXml(m.staves[0], 1, score).join('');
    const izquierda = pentagramaXml(m.staves[1], 2, score);
    // Mano izquierda con las marcas de pedal intercaladas en su posición.
    let left = '';
    let pos = 0;
    const pedals = [...m.pedals];
    for (const [i, e] of m.staves[1].entries()) {
      while (pedals.length > 0 && pedals[0]!.position < e.start + e.duration) {
        const p = pedals.shift()!;
        const offset = p.position - pos;
        left +=
          '<direction placement="below"><direction-type>' +
          pedalXml(p.type) +
          (offset !== 0 ? `<offset>${offset}</offset>` : '') +
          '<staff>2</staff></direction>';
      }
      left += izquierda[i];
      pos = e.start + e.duration;
    }
    for (const p of pedals) {
      left +=
        '<direction placement="below"><direction-type>' +
        pedalXml(p.type) +
        `<offset>${p.position - pos}</offset><staff>2</staff></direction>`;
    }
    return (
      `<measure number="${m.number}">${attributes}${right}` +
      `<backup><duration>${measureLength}</duration></backup>${left}</measure>`
    );
  });
  return documento(score, 'Piano', measures, sonido('Piano', 1));
}

/**
 * Toma cuantizada: las notas como están escritas en la partitura (tempo fijo, ligaduras
 * unidas), para exportar un MIDI "limpio" que cualquier editor de partituras lee igual.
 */
export function quantizedTake(score: Score, instrument: Instrument = 'piano'): Take {
  const measureLength = Math.round(score.time[0] * (4 / score.time[1]) * score.divisions);
  const secondsPerDiv = 60 / score.bpm / score.divisions;
  const notes: NoteEvent[] = [];
  const pedals: PedalEvent[] = [];
  score.measures.forEach((m, mi) => {
    const base = mi * measureLength;
    m.staves.forEach((events, staff) => {
      for (const e of events) {
        for (const pitch of e.pitches) {
          const start = (base + e.start) * secondsPerDiv;
          const end = (base + e.start + e.duration) * secondsPerDiv;
          if (e.tieStop) {
            // Continúa una nota ligada: se alarga la anterior de esa tecla.
            const previas = notes.filter(
              (n) => n.pitch === pitch && Math.abs(n.end - start) < 1e-6,
            );
            if (previas.length > 0) {
              for (const n of previas) n.end = end;
              continue;
            }
          }
          const n = createNoteEvent({ pitch, start, end, velocity: 80, origin: 'edit' });
          if (instrument === 'piano') {
            n.hand = staff === 0 ? 'R' : 'L';
            n.handSource = 'auto';
          }
          if (e.tecnicas?.[pitch])
            n.tecnica = e.tecnicas[pitch] as NonNullable<NoteEvent['tecnica']>;
          // La cuerda y el traste de la pieza (un unísono son dos notas).
          const ps = e.posiciones?.[pitch];
          if (ps?.length) for (const pos of ps) notes.push({ ...createNoteEvent(n), ...pos });
          else notes.push(n);
        }
      }
    });
    for (const p of m.pedals) {
      pedals.push({
        kind: 'sustain',
        time: (base + p.position) * secondsPerDiv,
        value: p.type === 'start' ? 127 : 0,
      });
    }
  });
  notes.sort((a, b) => a.start - b.start || a.pitch - b.pitch);
  return createTake({
    title: score.title,
    tracks: [
      createTrack({
        instrument,
        name: instrument === 'piano' ? 'Piano' : 'Pieza',
        notes,
        pedals: instrument === 'piano' ? pedals : [],
      }),
    ],
    tempoMap: [{ time: 0, bpm: score.bpm }],
    timeSignature: score.time,
    duration: score.measures.length * measureLength * secondsPerDiv,
    keyboardRange: fitKeyboardRange(notes.map((n) => n.pitch)),
  });
}
