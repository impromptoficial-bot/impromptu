import { app, dialog, net, shell } from 'electron';
import type { BrowserWindow } from 'electron';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { rm } from 'node:fs/promises';
import { join } from 'node:path';

/**
 * Actualizador automático (Jacobo, 2026-12-20): al abrir la app mira el último release del
 * repositorio en GitHub; si hay una versión más nueva, ofrece bajar su instalador y abrirlo.
 * Las piezas y los ajustes viven en la carpeta de datos de la app, así que no se tocan.
 *
 * Sin dependencias: el release trae `Impromptu-<versión>-instalador.exe` y GitHub da su SHA-256.
 */
const REPO = 'jjacobolalvarez34-rgb/impromptu';
const ULTIMO = `https://api.github.com/repos/${REPO}/releases/latest`;

interface Asset {
  name: string;
  size: number;
  browser_download_url: string;
  digest?: string | null;
}
interface Release {
  tag_name: string;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
  assets: Asset[];
}

/** "v0.10.1" > "0.9.3". Solo números separados por puntos; lo demás cuenta como 0. */
export function esMasNueva(candidata: string, actual: string): boolean {
  const partes = (v: string) =>
    v
      .replace(/^v/i, '')
      .split(/[.-]/)
      .slice(0, 3)
      .map((p) => Number.parseInt(p, 10) || 0);
  const a = partes(candidata);
  const b = partes(actual);
  for (let i = 0; i < 3; i++) {
    const d = (a[i] ?? 0) - (b[i] ?? 0);
    if (d !== 0) return d > 0;
  }
  return false;
}

async function ultimoRelease(): Promise<Release | null> {
  const res = await net.fetch(ULTIMO, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'Impromptu' },
  });
  if (!res.ok) return null;
  const r = (await res.json()) as Release;
  return r.draft || r.prerelease ? null : r;
}

/** Baja el instalador mostrando el avance en la barra de tareas; comprueba su SHA-256. */
async function bajar(win: BrowserWindow, asset: Asset): Promise<string> {
  const destino = join(app.getPath('temp'), asset.name);
  const res = await net.fetch(asset.browser_download_url, {
    headers: { 'User-Agent': 'Impromptu' },
  });
  if (!res.ok || !res.body) throw new Error(`Descarga: ${res.status}`);
  const total = Number(res.headers.get('content-length')) || asset.size;
  const hash = createHash('sha256');
  const salida = createWriteStream(destino);
  let bajado = 0;
  const lector = res.body.getReader();
  try {
    for (;;) {
      const { done, value } = await lector.read();
      if (done) break;
      hash.update(value);
      bajado += value.length;
      if (!salida.write(value)) await new Promise<void>((ok) => salida.once('drain', () => ok()));
      if (!win.isDestroyed() && total > 0) win.setProgressBar(bajado / total);
    }
  } finally {
    await new Promise<void>((ok) => salida.end(() => ok()));
    if (!win.isDestroyed()) win.setProgressBar(-1);
  }
  const esperado = asset.digest?.startsWith('sha256:') ? asset.digest.slice(7) : null;
  if (esperado && hash.digest('hex') !== esperado) {
    await rm(destino, { force: true });
    throw new Error('El instalador bajado no coincide con el publicado.');
  }
  return destino;
}

let buscando = false;

/**
 * Busca una versión nueva. `avisarSiNoHay` es para "Ayuda → Buscar actualizaciones": entonces
 * también dice cuando ya es la última o cuando no hay conexión.
 */
export async function buscarActualizacion(
  win: BrowserWindow,
  avisarSiNoHay = false,
): Promise<void> {
  if (buscando) return;
  buscando = true;
  try {
    const r = await ultimoRelease().catch(() => null);
    const asset = r?.assets.find((a) => /-instalador\.exe$/i.test(a.name));
    const actual = app.getVersion();
    if (!r || !asset || !esMasNueva(r.tag_name, actual)) {
      if (avisarSiNoHay && !win.isDestroyed()) {
        await dialog.showMessageBox(win, {
          type: 'info',
          title: 'Actualizaciones',
          message: r
            ? `Ya tienes la última versión (${actual}).`
            : 'No se pudo revisar si hay una versión nueva. Revisa tu conexión.',
        });
      }
      return;
    }
    const nueva = r.tag_name.replace(/^v/i, '');
    const megas = Math.round(asset.size / 1_000_000);
    const { response } = await dialog.showMessageBox(win, {
      type: 'info',
      title: 'Hay una versión nueva',
      message: `Impromptu ${nueva} ya está disponible (tienes la ${actual}).`,
      detail: `Se baja el instalador (${megas} MB) y se abre; tus piezas y ajustes se quedan como están.`,
      buttons: ['Actualizar ahora', 'Más tarde', 'Ver qué cambió'],
      defaultId: 0,
      cancelId: 1,
      noLink: true,
    });
    if (response === 2) {
      void shell.openExternal(r.html_url);
      return;
    }
    if (response !== 0) return;
    const archivo = await bajar(win, asset);
    // El instalador corre aparte; la app se cierra para que pueda reemplazar sus archivos.
    spawn(archivo, [], { detached: true, stdio: 'ignore' }).unref();
    app.quit();
  } catch (e) {
    if (!win.isDestroyed()) {
      await dialog.showMessageBox(win, {
        type: 'warning',
        title: 'Actualizaciones',
        message: 'No se pudo bajar la versión nueva.',
        detail: e instanceof Error ? e.message : String(e),
      });
    }
  } finally {
    buscando = false;
  }
}

/** Al abrir: solo en la app instalada, un rato después de arrancar para no estorbar. */
export function actualizarAlAbrir(win: BrowserWindow): void {
  if (!app.isPackaged || process.env.IMPROMPTU_SIN_ACTUALIZAR) return;
  setTimeout(() => void buscarActualizacion(win), 10_000);
}
