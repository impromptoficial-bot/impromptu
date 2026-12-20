import { create } from 'zustand';

/**
 * Estado de la cuenta (pedido 69). Va aparte del cliente de Supabase para que la interfaz
 * pueda leerlo sin cargar la librería hasta que haga falta.
 */
export interface Cuenta {
  /** `fuera`: sin sesión; `codigo`: se mandó el código al correo y falta escribirlo. */
  estado: 'cargando' | 'fuera' | 'codigo' | 'dentro';
  correo: string | null;
  sincronizando: boolean;
  /** ISO de la última sincronización completa en este equipo. */
  ultima: string | null;
  /** Resumen de la última sincronización: "3 subidas, 1 bajada". */
  resumen: string | null;
  error: string | null;
}

export const useCuenta = create<Cuenta>(() => ({
  estado: 'cargando',
  correo: null,
  sincronizando: false,
  ultima: null,
  resumen: null,
  error: null,
}));
