import { Button } from '@impromptu/ui';
import { Cloud, CloudOff, LogOut, RefreshCw } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { useCuenta } from './estado';
import styles from './CuentaPanel.module.css';

/** El cliente de la nube se carga recién cuando se muestra la cuenta. */
const cargarNube = () => import('./nube');

/**
 * Cuenta y nube (pedido 69): entrar con el correo y un código, y ver cómo va la
 * sincronización. Sin cuenta, todo se guarda en el equipo como siempre.
 */
export function CuentaPanel() {
  const { estado, correo, sincronizando, ultima, resumen, error } = useCuenta();
  const [texto, setTexto] = useState('');
  const [codigo, setCodigo] = useState('');
  const [enviando, setEnviando] = useState(false);
  const idCorreo = useId();
  const idCodigo = useId();

  useEffect(() => {
    void cargarNube().then((n) => n.iniciarCuenta());
  }, []);

  const conEspera = (fn: () => Promise<void>) => {
    setEnviando(true);
    void fn().finally(() => setEnviando(false));
  };

  return (
    <section aria-labelledby="cuenta" className={styles.cuenta}>
      <h2 id="cuenta" className="ui-etiqueta">
        Tu cuenta y la nube
      </h2>

      {estado === 'cargando' && <p className="ui-secundario">Revisando la sesión…</p>}

      {estado === 'fuera' && (
        <form
          className={styles.fila}
          onSubmit={(e) => {
            e.preventDefault();
            if (texto.trim()) conEspera(async () => (await cargarNube()).pedirCodigo(texto));
          }}
        >
          <p className="ui-secundario">
            Entra con tu correo y tus piezas se guardan en la nube para abrirlas en el celular, la
            PC o la web. Lo que ya tienes en este equipo se sube solo; no se pierde nada. Las piezas
            son gratis; el audio y el video se quedan en tu equipo.
          </p>
          <label htmlFor={idCorreo} className={styles.etiqueta}>
            Correo
          </label>
          <div className={styles.controles}>
            <input
              id={idCorreo}
              type="email"
              autoComplete="email"
              required
              className={styles.campo}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="tu@correo.com"
            />
            <Button type="submit" variant="primary" disabled={enviando}>
              {enviando ? 'Enviando…' : 'Enviarme un código'}
            </Button>
          </div>
        </form>
      )}

      {estado === 'codigo' && (
        <form
          className={styles.fila}
          onSubmit={(e) => {
            e.preventDefault();
            conEspera(async () => (await cargarNube()).entrarConCodigo(codigo));
          }}
        >
          <p className="ui-secundario">
            Te mandamos un código de 6 cifras a <strong>{correo}</strong>. Si no llega en un minuto,
            revisa la carpeta de spam.
          </p>
          <label htmlFor={idCodigo} className={styles.etiqueta}>
            Código
          </label>
          <div className={styles.controles}>
            <input
              id={idCodigo}
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9 ]{6,8}"
              required
              className={`${styles.campo} ${styles.codigo}`}
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
            />
            <Button type="submit" variant="primary" disabled={enviando}>
              {enviando ? 'Entrando…' : 'Entrar'}
            </Button>
            <Button type="button" onClick={() => void cargarNube().then((n) => n.cambiarCorreo())}>
              Usar otro correo
            </Button>
          </div>
        </form>
      )}

      {estado === 'dentro' && (
        <div className={styles.fila}>
          <p className={styles.estado}>
            <Cloud aria-hidden="true" /> Conectado como <strong>{correo}</strong>
          </p>
          <p className="ui-secundario" aria-live="polite">
            {sincronizando
              ? 'Sincronizando tus piezas…'
              : ultima
                ? `Última sincronización: ${new Date(ultima).toLocaleString('es')}${resumen ? ` · ${resumen}` : ''}.`
                : 'Todavía no se sincroniza.'}
          </p>
          <div className={styles.controles}>
            <Button
              disabled={sincronizando}
              onClick={() => void cargarNube().then((n) => n.sincronizar())}
            >
              <RefreshCw aria-hidden="true" /> Sincronizar ahora
            </Button>
            <Button onClick={() => void cargarNube().then((n) => n.salir())}>
              <LogOut aria-hidden="true" /> Cerrar sesión
            </Button>
          </div>
          <p className="ui-secundario">
            Al cerrar sesión, tus piezas se quedan en este equipo y en la nube.
          </p>
        </div>
      )}

      {error && (
        <p role="alert" className={styles.error}>
          <CloudOff aria-hidden="true" /> {error}
        </p>
      )}
    </section>
  );
}
