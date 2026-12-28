export interface Caja {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Dónde va la tarjeta para no tapar lo que señala: al lado de lo alto (los paneles), y debajo o
 * encima de lo bajo (los botones). Si no cabe en ningún lado, abajo y centrada.
 */
export function lugarTarjeta(
  marca: Caja,
  tarjeta: { width: number; height: number },
  pantalla: { width: number; height: number },
  aire = 14,
): { x: number; y: number } {
  const orilla = 12;
  const dentro = (v: number, max: number) => Math.min(Math.max(orilla, v), Math.max(orilla, max));
  const maxX = pantalla.width - tarjeta.width - orilla;
  const maxY = pantalla.height - tarjeta.height - orilla;
  const centroX = dentro(marca.x + marca.width / 2 - tarjeta.width / 2, maxX);
  const centroY = dentro(marca.y + marca.height / 2 - tarjeta.height / 2, maxY);
  const derecha = marca.x + marca.width + aire;
  const izquierda = marca.x - aire - tarjeta.width;
  const abajo = marca.y + marca.height + aire;
  const arriba = marca.y - aire - tarjeta.height;
  const lados = [
    { cabe: derecha <= maxX, x: derecha, y: centroY },
    { cabe: izquierda >= orilla, x: izquierda, y: centroY },
  ];
  const verticales = [
    { cabe: abajo <= maxY, x: centroX, y: abajo },
    { cabe: arriba >= orilla, x: centroX, y: arriba },
  ];
  const alto = marca.height > pantalla.height * 0.4;
  const orden = alto ? [...lados, ...verticales] : [...verticales, ...lados];
  const elegido = orden.find((l) => l.cabe) ?? {
    x: dentro((pantalla.width - tarjeta.width) / 2, maxX),
    y: Math.max(orilla, maxY),
  };
  return { x: elegido.x, y: elegido.y };
}
