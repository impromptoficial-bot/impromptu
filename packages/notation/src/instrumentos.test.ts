import { createNoteEvent, createTake, createTrack } from '@impromptu/core';
import type { Instrument } from '@impromptu/core';
import { describe, expect, it } from 'vitest';
import { buildScore, splitFigures } from './score';
import type { ScoreEvent } from './score';
import { barrasDe, quantizedTake, toMusicXml } from './musicxml';
import { beatsOf } from './tempo';

function toma(instrument: Instrument, pitches: number[]) {
  const notes = pitches.map((pitch, i) =>
    createNoteEvent({ pitch, start: i * 0.5, end: i * 0.5 + 0.45, velocity: 90, origin: 'edit' }),
  );
  return createTake({
    title: 'Prueba',
    tracks: [createTrack({ instrument, notes })],
    tempoMap: [{ time: 0, bpm: 120 }],
  });
}

describe('partitura de otros instrumentos', () => {
  it('guitarra: pentagrama y tablatura con cuerda y traste', () => {
    const t = toma('guitar', [40, 45, 50, 55, 59, 64, 67, 69]);
    const score = buildScore(t, { beats: beatsOf(t), instrument: 'guitar' });
    const xml = toMusicXml(score, { instrument: 'guitar' });
    expect(xml).toContain('<sign>TAB</sign>');
    expect(xml).toContain('<staff-lines>6</staff-lines>');
    expect(xml).toContain('<string>6</string><fret>0</fret>');
    expect(xml).toContain('<clef-octave-change>-1</clef-octave-change>');
    expect(xml).toContain('<part-name>Guitarra</part-name>');
  });

  it('guitarra: solo la tablatura, sin el pentagrama de notas', () => {
    const t = toma('guitar', [40, 45, 50]);
    const xml = toMusicXml(buildScore(t, { beats: beatsOf(t), instrument: 'guitar' }), {
      instrument: 'guitar',
      soloTablatura: true,
    });
    expect(xml).toContain('<clef><sign>TAB</sign>');
    expect(xml).not.toContain('<staves>2</staves>');
    expect(xml).not.toContain('<backup>');
  });

  it('bajo: tablatura de 4 cuerdas con la nota grave en su cuerda', () => {
    const t = toma('bass', [33, 40]);
    const xml = toMusicXml(buildScore(t, { beats: beatsOf(t), instrument: 'bass' }), {
      instrument: 'bass',
    });
    expect(xml).toContain('<staff-lines>4</staff-lines>');
    // La 33 es la cuerda La (3) al aire; la 40, la cuerda Mi grave (4) en el traste 12 o la La en el 7.
    expect(xml).toContain('<string>3</string><fret>0</fret>');
    expect(xml).toContain('<part-name>Bajo</part-name>');
  });

  it('hoja vacía con varios compases', () => {
    const t = toma('guitar', []);
    const score = buildScore(t, { beats: beatsOf(t), instrument: 'guitar', compasesMinimos: 4 });
    expect(score.measures).toHaveLength(4);
  });

  it('batería: pentagrama de percusión con platillos en cruz', () => {
    const t = toma('drums', [36, 42, 38, 42]);
    const score = buildScore(t, { beats: beatsOf(t), instrument: 'drums' });
    const xml = toMusicXml(score, { instrument: 'drums' });
    expect(xml).toContain('<sign>percussion</sign>');
    expect(xml).toContain(
      '<unpitched><display-step>F</display-step><display-octave>4</display-octave></unpitched>',
    );
    expect(xml).toContain('<notehead>x</notehead>');
  });

  it('el piano sigue igual (dos pentagramas)', () => {
    const t = toma('piano', [60, 48]);
    const xml = toMusicXml(buildScore(t, { beats: beatsOf(t) }));
    expect(xml).toContain('<staves>2</staves>');
    expect(xml).toContain('<sign>F</sign><line>4</line>');
  });
});

describe('ukelele', () => {
  it('clave de sol sin octava, cuatro líneas y la 4.ª cuerda aguda', () => {
    const t = toma('ukulele', [60, 64, 67, 72]);
    const score = buildScore(t, { beats: beatsOf(t), instrument: 'ukulele' });
    const xml = toMusicXml(score, { instrument: 'ukulele' });
    expect(xml).toContain('<part-name>Ukelele</part-name>');
    expect(xml).not.toContain('clef-octave-change');
    expect(xml).toContain('<staff-lines>4</staff-lines>');
    expect(xml).toContain(
      '<staff-tuning line="1"><tuning-step>G</tuning-step><tuning-octave>4</tuning-octave>',
    );
    // Do agudo: 1.ª cuerda, traste 3.
    expect(xml).toContain('<string>1</string><fret>3</fret>');
  });
});

describe('lo que se escribe es lo que cae', () => {
  const conPosicion = (string: number, fret: number, pitch: number, start: number, extra = {}) =>
    createNoteEvent({
      pitch,
      start,
      end: start + 0.45,
      velocity: 90,
      origin: 'edit',
      string,
      fret,
      ...extra,
    });
  const hoja = (instrument: Instrument, notes: ReturnType<typeof conPosicion>[]) => {
    const t = createTake({
      title: 'Prueba',
      tracks: [createTrack({ instrument, notes })],
      tempoMap: [{ time: 0, bpm: 120 }],
    });
    const score = buildScore(t, { beats: beatsOf(t), instrument });
    return { score, xml: toMusicXml(score, { instrument, soloTablatura: true }) };
  };

  it('la tablatura respeta la cuerda y el traste de la pieza', () => {
    // Un Mi agudo en la 2.ª cuerda, traste 5: al aire sería más fácil, pero no es lo que cae.
    const { xml } = hoja('guitar', [conPosicion(2, 5, 64, 0), conPosicion(3, 14, 69, 0.5)]);
    expect(xml).toContain('<string>2</string><fret>5</fret>');
    expect(xml).toContain('<string>3</string><fret>14</fret>');
  });

  it('un unísono en dos cuerdas son dos notas en la tablatura y en el MIDI cuantizado', () => {
    const { score, xml } = hoja('guitar', [conPosicion(1, 0, 64, 0), conPosicion(2, 5, 64, 0)]);
    expect(xml).toContain('<string>1</string><fret>0</fret>');
    expect(xml).toContain('<string>2</string><fret>5</fret>');
    const limpia = quantizedTake(score, 'guitar');
    expect(limpia.tracks[0]!.instrument).toBe('guitar');
    expect(limpia.tracks[0]!.notes.map((n) => n.string).sort()).toEqual([1, 2]);
  });

  it('los ligados y deslizados empiezan en la nota anterior de su cuerda', () => {
    const { xml } = hoja('guitar', [
      conPosicion(3, 5, 60, 0),
      conPosicion(3, 7, 62, 0.5, { tecnica: 'hammer' }),
      conPosicion(3, 9, 64, 1, { tecnica: 'slide-arriba' }),
    ]);
    const cuenta = (r: RegExp) => [...xml.matchAll(r)].length;
    expect(cuenta(/<hammer-on type="start">/g)).toBe(1);
    expect(cuenta(/<hammer-on type="stop">/g)).toBe(1);
    expect(cuenta(/<slide type="start"/g)).toBe(1);
    expect(cuenta(/<slide type="stop"/g)).toBe(1);
  });

  it('batería: hi-hat abierto y campana con su cabeza, y cada pieza con su sonido', () => {
    const t = toma('drums', [42, 46, 53, 36]);
    const xml = toMusicXml(buildScore(t, { beats: beatsOf(t), instrument: 'drums' }), {
      instrument: 'drums',
    });
    expect(xml).toContain('<notehead>circle-x</notehead>');
    expect(xml).toContain('<notehead>diamond</notehead>');
    expect(xml).toContain('<instrument id="P1-I46"/>');
    // MusicXML cuenta los golpes desde 1: el bombo (36) es el 37.
    expect(xml).toContain('<midi-unpitched>37</midi-unpitched>');
  });

  it('6/8: dos pulsos de negra con puntillo, sin ligaduras de más', () => {
    // Blanca con puntillo, y dos negras con puntillo.
    expect(splitFigures(0, 36, 36, true)).toEqual([[0, 36]]);
    expect(splitFigures(18, 36, 36, true)).toEqual([[18, 36]]);
    // Una negra que empieza en la 2.ª corchea se queda entera dentro de su pulso.
    expect(splitFigures(6, 18, 36, true)).toEqual([[6, 18]]);
    // Y la que cruza el pulso se parte justo ahí.
    expect(splitFigures(12, 24, 36, true)).toEqual([
      [12, 18],
      [18, 24],
    ]);
    const t = {
      ...toma(
        'guitar',
        [40, 47, 52, 55, 52, 47].map((p) => p),
      ),
      timeSignature: [6, 8] as [number, number],
    };
    const xml = toMusicXml(buildScore(t, { beats: beatsOf(t), instrument: 'guitar' }), {
      instrument: 'guitar',
    });
    expect(xml).toContain('<beat-unit-dot/><per-minute>80</per-minute>');
  });
});

describe('lectura de la hoja', () => {
  const nota = (pitch: number, start: number, end = start + 0.1) =>
    createNoteEvent({ pitch, start, end, velocity: 90, origin: 'midi-file' });
  const conNotas = (instrument: Instrument, notes: ReturnType<typeof nota>[], bpm: number) =>
    createTake({
      title: 'Prueba',
      tracks: [createTrack({ instrument, notes })],
      tempoMap: [{ time: 0, bpm }],
    });

  it('une las corcheas del mismo pulso con una barra, y no las de pulsos distintos', () => {
    const figura = (start: number, type: 'eighth' | '16th' | 'quarter', dots = 0) =>
      ({ start, type, dots, pitches: [60] }) as unknown as ScoreEvent;
    expect(barrasDe([figura(0, 'eighth'), figura(6, 'eighth'), figura(12, 'quarter')], 12)).toEqual(
      ['<beam number="1">begin</beam>', '<beam number="1">end</beam>', ''],
    );
    // Corchea sola después de una negra con puntillo: queda con su corchete.
    expect(barrasDe([figura(0, 'quarter', 1), figura(18, 'eighth')], 12)).toEqual(['', '']);
    // Corchea con puntillo y semicorchea: la segunda barra es un pedacito hacia atrás.
    expect(barrasDe([figura(0, 'eighth', 1), figura(9, '16th')], 12)[1]).toBe(
      '<beam number="1">end</beam><beam number="2">backward hook</beam>',
    );
    // En 6/8 van de a tres.
    expect(
      barrasDe(
        [0, 6, 12, 18, 24, 30].map((s) => figura(s, 'eighth')),
        18,
      ).map((b) => b.replace(/<[^>]+>/g, '')),
    ).toEqual(['begin', 'continue', 'end', 'begin', 'continue', 'end']);
  });

  it('batería: todas las plicas van hacia arriba', () => {
    const t = toma('drums', [36, 42, 38, 42]);
    const xml = toMusicXml(buildScore(t, { beats: beatsOf(t), instrument: 'drums' }), {
      instrument: 'drums',
    });
    expect(xml.match(/<stem>up<\/stem>/g)).toHaveLength(4);
    // El último golpe completa su pulso: negra, no semicorchea con silencios.
    const solo = conNotas('drums', [nota(36, 0, 0.05)], 120);
    const s = buildScore(solo, { beats: beatsOf(solo), instrument: 'drums' });
    expect(s.measures[0]!.staves[0][0]!.type).toBe('quarter');
  });

  it('un MIDI con swing empieza en su primer tiempo y se escribe en tresillos (BUG-017)', () => {
    const negra = 60 / 168;
    const notes = Array.from({ length: 16 }, (_, c) =>
      [0, 1, 5 / 3, 2, 3, 11 / 3].map((x) => c * 4 + x),
    )
      .flat()
      .map((x) => nota(51, x * negra));
    const t = conNotas('drums', notes, 168);
    const s = buildScore(t, { beats: beatsOf(t), instrument: 'drums' });
    expect(s.measures[0]!.staves[0].map((e) => e.start)).toEqual([0, 12, 20, 24, 36, 44]);
    expect(s.measures[0]!.staves[0][2]!.triplet).toBe(true);
  });

  it('un rasgueo desgranado no corre la pieza un tiempo (BUG-017)', () => {
    const negra = 60 / 168;
    // Cada acorde se abre en 60 ms: las notas caen un poco después del pulso.
    const notes = Array.from({ length: 24 }, (_, i) =>
      [67, 60, 64, 72].map((p, k) => nota(p, i * negra + k * 0.02, (i + 0.9) * negra)),
    ).flat();
    const t = conNotas('ukulele', notes, 168);
    const s = buildScore(t, { beats: beatsOf(t), instrument: 'ukulele' });
    expect(s.measures[0]!.staves[0].map((e) => [e.start, e.pitches.length])).toEqual([
      [0, 4],
      [12, 4],
      [24, 4],
      [36, 4],
    ]);
  });
});
