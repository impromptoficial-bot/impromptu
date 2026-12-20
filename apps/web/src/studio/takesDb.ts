import type { Take, Instrument } from '@impromptu/core';
import { instrumentoDe } from '@impromptu/render';
import { deleteMedia } from './mediaStore';

/**
 * Tomas guardadas en IndexedDB del navegador (ARQUITECTURA: almacenamiento).
 * Nada sale del equipo. Un envoltorio mínimo, sin dependencias.
 */
const DB_NAME = 'impromptu';
const STORE = 'takes';
const VERSION = 1;

export interface TakeSummary {
  id: string;
  title: string;
  createdAt: string;
  duration: number;
  notes: number;
  /** De dónde salió: el teclado (MIDI en vivo), el micrófono o un archivo de audio. */
  source: 'teclado' | 'microfono' | 'archivo';
  /** Trae video de la cámara. */
  video: boolean;
  /** Trae audio (del micrófono o del archivo convertido). */
  audio: boolean;
  /** Instrumento de la grabación (fase 9). */
  instrumento: Instrument;
}

function sourceOf(t: Take): TakeSummary['source'] {
  const fromKeyboard = t.tracks.some((tr) => tr.notes.some((n) => n.origin === 'midi-live'));
  if (fromKeyboard || !t.media.some((m) => m.kind === 'audio')) return 'teclado';
  return /^Grabación de audio \d+$/.test(t.title) ? 'microfono' : 'archivo';
}

let opening: Promise<IDBDatabase> | null = null;

function db(): Promise<IDBDatabase> {
  opening ??= new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, VERSION);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) {
        req.result.createObjectStore(STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return opening;
}

function run<T>(
  mode: IDBTransactionMode,
  fn: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return db().then(
    (database) =>
      new Promise<T>((resolve, reject) => {
        const req = fn(database.transaction(STORE, mode).objectStore(STORE));
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      }),
  );
}

/** Aviso de cambios para la nube (pedido 69): la cuenta se suscribe sin crear un ciclo. */
type Cambio = { tipo: 'guardada'; take: Take } | { tipo: 'borrada'; id: string };
const oyentes = new Set<(c: Cambio) => void>();
export function onTakesChanged(fn: (c: Cambio) => void): () => void {
  oyentes.add(fn);
  return () => oyentes.delete(fn);
}

/** Guarda la toma tal cual, sin tocar la fecha ni avisar (la usa la sincronización). */
export const storeTake = (take: Take) => run('readwrite', (s) => s.put(take)).then(() => undefined);

/** Guarda un cambio hecho en este equipo: marca la fecha y avisa a la nube. */
export async function saveTake(take: Take): Promise<void> {
  const conFecha = { ...take, updatedAt: new Date().toISOString() };
  await storeTake(conFecha);
  for (const fn of oyentes) fn({ tipo: 'guardada', take: conFecha });
}

export const loadTake = (id: string) => run<Take | undefined>('readonly', (s) => s.get(id));
export const loadAllTakes = () => run<Take[]>('readonly', (s) => s.getAll());

/** Quita la toma de este equipo. `avisar = false` cuando el borrado viene de la nube. */
export async function deleteTake(id: string, avisar = true): Promise<void> {
  const take = await loadTake(id);
  for (const media of take?.media ?? []) await deleteMedia(media.storageKey);
  await run('readwrite', (s) => s.delete(id));
  if (avisar) for (const fn of oyentes) fn({ tipo: 'borrada', id });
}

export async function listTakes(): Promise<TakeSummary[]> {
  const takes = await run<Take[]>('readonly', (s) => s.getAll());
  return takes
    .map((t) => ({
      id: t.id,
      title: t.title,
      createdAt: t.createdAt,
      duration: t.duration,
      notes: t.tracks.reduce((n, tr) => n + tr.notes.length, 0),
      source: sourceOf(t),
      video: t.media.some((m) => m.kind === 'video'),
      audio: t.media.some((m) => m.kind === 'audio'),
      instrumento: instrumentoDe(t),
    }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function renameTake(id: string, title: string): Promise<void> {
  const take = await loadTake(id);
  if (take) await saveTake({ ...take, title });
}
