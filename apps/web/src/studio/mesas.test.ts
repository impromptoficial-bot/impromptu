import { createNoteEvent, createTake, createTrack } from '@impromptu/core';
import type { Instrument } from '@impromptu/core';
import { beforeEach, describe, expect, it } from 'vitest';
import { transport, useStudio } from './store';

const pieza = (instrument: Instrument, title: string, conNotas = true) =>
  createTake({
    title,
    tracks: [
      createTrack({
        instrument,
        notes: conNotas
          ? [createNoteEvent({ pitch: 40, start: 0, end: 4, velocity: 80, origin: 'midi-file' })]
          : [],
      }),
    ],
    duration: 5,
  });
const s = () => useStudio.getState();

describe('cada instrumento tiene su mesa (BUG-015)', () => {
  beforeEach(() => {
    for (const i of ['piano', 'guitar', 'bass', 'ukulele', 'drums'] as const) {
      s().setInstrumento(i);
      useStudio.setState({ take: null });
    }
    s().setInstrumento('piano');
  });

  it('al abrir una pieza, el instrumento elegido es el suyo, también el piano', () => {
    s().open(pieza('guitar', 'riff'));
    expect(s().instrumento).toBe('guitar');
    s().open(pieza('piano', 'vals'));
    expect(s().instrumento).toBe('piano');
  });

  it('cambiar de instrumento no deja en pantalla la pieza de otro', () => {
    s().open(pieza('piano', 'vals'));
    s().setInstrumento('drums');
    expect(s().take).toBeNull();
    expect(transport.now()).toBe(0);
  });

  it('al volver, la pieza sigue como estaba: segundo, cambios y deshacer', () => {
    s().open(pieza('guitar', 'riff'));
    s().edit((t) => ({ ...t, title: 'riff corregido' }));
    transport.seek(3);
    s().setInstrumento('piano');
    s().setInstrumento('guitar');
    expect(s().take?.title).toBe('riff corregido');
    expect(transport.now()).toBe(3);
    expect(transport.duration).toBe(5);
    s().undo();
    expect(s().take?.title).toBe('riff');
  });

  it('abrir una pieza de otro instrumento guarda la que había', () => {
    s().open(pieza('bass', 'línea'));
    s().open(pieza('drums', 'ritmo'));
    s().setInstrumento('bass');
    expect(s().take?.title).toBe('línea');
  });

  it('un archivo sin notas no cambia el instrumento', () => {
    s().setInstrumento('guitar');
    s().open(pieza('piano', 'vacío', false));
    expect(s().instrumento).toBe('guitar');
  });

  it('una pieza que no es de piano no queda con un "Deshacer" que no hace nada', () => {
    s().open(pieza('drums', 'ritmo'));
    expect(s().history).toHaveLength(0);
  });
});
