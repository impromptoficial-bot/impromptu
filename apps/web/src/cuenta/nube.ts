import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Take } from '@impromptu/core';
import { instrumentoDe } from '@impromptu/render';
import { isDesktop } from '../desktop';
import { refreshTakes } from '../studio/live';
import { loadMedia } from '../studio/mediaStore';
import { deleteTake, loadAllTakes, loadTake, onTakesChanged, storeTake } from '../studio/takesDb';
import { useCuenta } from './estado';
import { planear } from './plan';

/**
 * Cuenta y nube (pedido 69, ADR-020): entrar con el correo y guardar las piezas en Supabase.
 * Sin cuenta, todo sigue igual que antes: las piezas viven en el equipo. Con cuenta, cada
 * cambio se sube solo y al entrar se juntan las del equipo con las de la nube sin perder nada.
 *
 * La clave pública (publishable) está hecha para ir en la app: la seguridad la ponen las
 * reglas por fila de la tabla `piezas` (cada cuenta solo ve lo suyo).
 */
const URL_NUBE: string =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) ??
  'https://vqqivmrelxwuiajsjnrm.supabase.co';
const CLAVE_NUBE: string =
  (import.meta.env.VITE_SUPABASE_KEY as string | undefined) ??
  'sb_publishable__v3_7ZuM17BOBMMSBERRBQ_T4ubxwPT';

const SINCRONIZADAS = 'impromptu-nube-sincronizadas';
const ULTIMA = 'impromptu-nube-ultima';

let cliente: SupabaseClient | null = null;
function nube(): SupabaseClient {
  cliente ??= createClient(URL_NUBE, CLAVE_NUBE, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
  });
  return cliente;
}

function origen(): 'web' | 'pc' {
  return isDesktop() ? 'pc' : 'web';
}

function leerSincronizadas(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(SINCRONIZADAS) ?? '[]') as string[]);
  } catch {
    return new Set();
  }
}
function guardarSincronizadas(ids: Set<string>): void {
  try {
    localStorage.setItem(SINCRONIZADAS, JSON.stringify([...ids]));
  } catch {
    // Sin almacenamiento: la próxima vez se tratan como nuevas (se suben, no se borran).
  }
}

const fechaDe = (t: Take) => t.updatedAt ?? t.createdAt;

/** Lo que se sube: la toma entera menos nada; los medios quedan como referencia. */
function fila(t: Take) {
  return {
    id: t.id,
    titulo: t.title,
    instrumento: instrumentoDe(t),
    datos: t,
    creado: t.createdAt,
    actualizado: fechaDe(t),
    borrado: false,
    origen: origen(),
  };
}

let iniciada = false;

/** Arranca la cuenta: lee la sesión guardada y se queda escuchando cambios. */
export function iniciarCuenta(): void {
  if (iniciada) return;
  iniciada = true;
  try {
    useCuenta.setState({ ultima: localStorage.getItem(ULTIMA) });
  } catch {
    // Sin almacenamiento.
  }
  const auth = nube().auth;
  auth.onAuthStateChange((evento, sesion) => {
    if (sesion) {
      const antes = useCuenta.getState().estado;
      useCuenta.setState({ estado: 'dentro', correo: sesion.user.email ?? null, error: null });
      if (antes !== 'dentro') window.setTimeout(() => void sincronizar(), 0);
    } else if (evento === 'SIGNED_OUT' || evento === 'INITIAL_SESSION') {
      if (useCuenta.getState().estado !== 'codigo') useCuenta.setState({ estado: 'fuera' });
    }
  });
  onTakesChanged((c) => {
    if (useCuenta.getState().estado !== 'dentro') return;
    if (c.tipo === 'guardada') void subir([c.take]);
    else void marcarBorrada(c.id);
  });
}

export async function pedirCodigo(correo: string): Promise<void> {
  useCuenta.setState({ error: null });
  const { error } = await nube().auth.signInWithOtp({
    email: correo.trim(),
    options: { emailRedirectTo: `${window.location.origin}${import.meta.env.BASE_URL}app` },
  });
  if (error) {
    useCuenta.setState({ error: traducir(error.message) });
    return;
  }
  useCuenta.setState({ estado: 'codigo', correo: correo.trim() });
}

export async function entrarConCodigo(codigo: string): Promise<void> {
  const correo = useCuenta.getState().correo;
  if (!correo) return;
  useCuenta.setState({ error: null });
  const { error } = await nube().auth.verifyOtp({
    email: correo,
    token: codigo.replace(/\s/g, ''),
    type: 'email',
  });
  if (error) useCuenta.setState({ error: traducir(error.message) });
}

export function cambiarCorreo(): void {
  useCuenta.setState({ estado: 'fuera', error: null });
}

export async function salir(): Promise<void> {
  // Las piezas se quedan en este equipo: salir no borra nada.
  await nube().auth.signOut();
  useCuenta.setState({ estado: 'fuera', correo: null, resumen: null });
}

async function subir(takes: readonly Take[]): Promise<boolean> {
  if (takes.length === 0) return true;
  const { error } = await nube()
    .from('piezas')
    .upsert(takes.map(fila), { onConflict: 'usuario,id' });
  if (error) {
    useCuenta.setState({ error: traducir(error.message) });
    return false;
  }
  const ids = leerSincronizadas();
  for (const t of takes) ids.add(t.id);
  guardarSincronizadas(ids);
  return true;
}

async function marcarBorrada(id: string): Promise<void> {
  const { error } = await nube()
    .from('piezas')
    .update({ borrado: true, actualizado: new Date().toISOString() })
    .eq('id', id);
  if (error) useCuenta.setState({ error: traducir(error.message) });
}

/**
 * Junta las piezas del equipo con las de la nube (ver `planear`). Al bajar una pieza que ya
 * existe aquí, se conservan los medios de este equipo (audio y video no suben).
 */
export async function sincronizar(): Promise<void> {
  if (useCuenta.getState().sincronizando || useCuenta.getState().estado !== 'dentro') return;
  useCuenta.setState({ sincronizando: true, error: null });
  try {
    const { data: remotas, error } = await nube().from('piezas').select('id, actualizado, borrado');
    if (error) throw new Error(error.message);
    const locales = await loadAllTakes();
    const ya = leerSincronizadas();
    const plan = planear(
      locales.map((t) => ({ id: t.id, actualizado: fechaDe(t) })),
      remotas as { id: string; actualizado: string; borrado: boolean }[],
      ya,
    );

    const porId = new Map(locales.map((t) => [t.id, t]));
    // Se suben de a 20 para no mandar pedidos enormes.
    for (let i = 0; i < plan.subir.length; i += 20) {
      const lote = plan.subir.slice(i, i + 20).map((id) => porId.get(id)!);
      if (!(await subir(lote))) throw new Error('No se pudieron subir las piezas');
    }

    for (let i = 0; i < plan.bajar.length; i += 20) {
      const ids = plan.bajar.slice(i, i + 20);
      const { data, error: e } = await nube().from('piezas').select('id, datos').in('id', ids);
      if (e) throw new Error(e.message);
      for (const r of data as { id: string; datos: Take }[]) {
        await storeTake(await conMediosLocales(r.datos));
        ya.add(r.id);
      }
    }

    for (const id of plan.quitarLocal) {
      await deleteTake(id, false);
      ya.delete(id);
    }
    guardarSincronizadas(ya);

    const ahora = new Date().toISOString();
    try {
      localStorage.setItem(ULTIMA, ahora);
    } catch {
      // Sin almacenamiento.
    }
    useCuenta.setState({ ultima: ahora, resumen: resumir(plan) });
    await refreshTakes();
  } catch (e) {
    useCuenta.setState({ error: traducir(e instanceof Error ? e.message : String(e)) });
  } finally {
    useCuenta.setState({ sincronizando: false });
  }
}

/** Medios de la copia de este equipo, o los de la nube que este equipo sí tenga guardados. */
async function conMediosLocales(take: Take): Promise<Take> {
  const local = await loadTake(take.id);
  if (local) return { ...take, media: local.media };
  const media = [];
  for (const m of take.media) if (await loadMedia(m.storageKey)) media.push(m);
  return { ...take, media };
}

function resumir(p: { subir: string[]; bajar: string[]; quitarLocal: string[] }): string {
  const partes = [];
  if (p.subir.length)
    partes.push(`${p.subir.length} ${p.subir.length === 1 ? 'subida' : 'subidas'}`);
  if (p.bajar.length)
    partes.push(`${p.bajar.length} ${p.bajar.length === 1 ? 'bajada' : 'bajadas'}`);
  if (p.quitarLocal.length)
    partes.push(`${p.quitarLocal.length} quitadas (borradas en otro equipo)`);
  return partes.length ? partes.join(', ') : 'Todo estaba al día';
}

function traducir(m: string): string {
  if (/rate limit|too many|seconds/i.test(m))
    return 'Espera un momento antes de pedir otro código (hay un límite por seguridad).';
  if (/expired|invalid/i.test(m)) return 'El código no sirve o ya venció. Pide uno nuevo.';
  if (/email.*invalid|valid email/i.test(m)) return 'Revisa el correo: no parece válido.';
  if (/fetch|network|Failed/i.test(m))
    return 'Sin conexión con la nube. Tus piezas siguen en este equipo.';
  if (/tope/i.test(m)) return m;
  return `La nube respondió: ${m}`;
}
