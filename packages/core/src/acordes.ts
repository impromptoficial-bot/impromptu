import type { Beat } from './meter';
import type { NoteEvent, Seconds } from './model';

/** Un acorde de guitarra tal como se pisa, desde que empieza hasta que cambia. */
export interface AcordeGuitarra {
  start: Seconds;
  end: Seconds;
  /** Cifrado: "Am", "F♯7". */
  cifrado: string;
  /** En español: "La menor". */
  nombre: string;
  /** Traste por cuerda (posición 0 = la 1.ª, la más aguda); null si no se toca. */
  forma: (number | null)[];
}

const LETRAS = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
const SILABAS = [
  'Do',
  'Do sostenido',
  'Re',
  'Mi bemol',
  'Mi',
  'Fa',
  'Fa sostenido',
  'Sol',
  'La bemol',
  'La',
  'Si bemol',
  'Si',
];

/** Intervalos desde la raíz, del más común al más raro. */
const TIPOS: { notas: number[]; cifra: string; nombre: string }[] = [
  { notas: [0, 4, 7], cifra: '', nombre: 'mayor' },
  { notas: [0, 3, 7], cifra: 'm', nombre: 'menor' },
  { notas: [0, 4, 7, 10], cifra: '7', nombre: 'séptima' },
  { notas: [0, 3, 7, 10], cifra: 'm7', nombre: 'menor séptima' },
  { notas: [0, 4, 7, 11], cifra: 'maj7', nombre: 'mayor séptima' },
  { notas: [0, 5, 7], cifra: 'sus4', nombre: 'suspendido cuarta' },
  { notas: [0, 2, 7], cifra: 'sus2', nombre: 'suspendido segunda' },
  { notas: [0, 2, 4, 7], cifra: 'add9', nombre: 'con novena' },
  { notas: [0, 3, 6], cifra: 'dim', nombre: 'disminuido' },
  { notas: [0, 4, 8], cifra: 'aug', nombre: 'aumentado' },
  { notas: [0, 3, 6, 9], cifra: 'dim7', nombre: 'disminuido séptima' },
  { notas: [0, 3, 6, 10], cifra: 'm7♭5', nombre: 'semidisminuido' },
  { notas: [0, 4, 7, 9], cifra: '6', nombre: 'con sexta' },
  { notas: [0, 3, 7, 9], cifra: 'm6', nombre: 'menor con sexta' },
  // Sin la quinta también se reconocen (muy común al tocar pocas cuerdas).
  { notas: [0, 4, 10], cifra: '7', nombre: 'séptima' },
  { notas: [0, 3, 10], cifra: 'm7', nombre: 'menor séptima' },
  { notas: [0, 4, 11], cifra: 'maj7', nombre: 'mayor séptima' },
  { notas: [0, 7], cifra: '5', nombre: 'quinta' },
];

/** Nombre del acorde que forman esas alturas (MIDI); null si no es ninguno conocido. */
export function nombrarAcorde(
  alturas: readonly number[],
): { cifrado: string; nombre: string } | null {
  if (alturas.length === 0) return null;
  const bajo = Math.min(...alturas) % 12;
  const clases = [...new Set(alturas.map((p) => p % 12))];
  // Primero con el bajo como raíz: "Am7" y "C6" tienen las mismas notas y manda la más grave.
  const raices = [bajo, ...clases.filter((c) => c !== bajo)];
  for (const raiz of raices) {
    const relativas = new Set(clases.map((c) => (c - raiz + 12) % 12));
    const tipo = TIPOS.find(
      (x) => x.notas.length === relativas.size && x.notas.every((i) => relativas.has(i)),
    );
    if (!tipo) continue;
    const sobre = raiz === bajo ? '' : `/${LETRAS[bajo]!}`;
    const con = raiz === bajo ? '' : `, bajo en ${SILABAS[bajo]!}`;
    return {
      cifrado: `${LETRAS[raiz]!}${tipo.cifra}${sobre}`,
      nombre: `${SILABAS[raiz]!} ${tipo.nombre}${con}`,
    };
  }
  return null;
}

/** Notas a menos de esto se tocan juntas (un rasgueo dura un poco). */
const JUNTAS = 0.05;
/** Silencio que da por terminado un acorde. */
const PAUSA = 1.5;
/** Trastes que alcanza una mano. */
const ALCANCE = 4;

/**
 * Los acordes de una parte de guitarra (notas con cuerda y traste), rasgueados o arpegiados: se
 * juntan las notas mientras quepan en la misma forma de la mano y se corta cuando una cuerda
 * cambia de traste o cuando un compás nuevo trae una cuerda que no estaba.
 */
export function acordesDeGuitarra(
  notas: readonly NoteEvent[],
  afinacion: readonly number[],
  beats: readonly Beat[] = [],
): AcordeGuitarra[] {
  const orden = notas
    .filter((n) => n.string !== undefined && n.fret !== undefined)
    .slice()
    .sort((a, b) => a.start - b.start);
  const compases = beats.filter((b) => b.beat === 1).map((b) => b.time);
  const salida: AcordeGuitarra[] = [];

  let forma = new Map<number, number>();
  let inicio = 0;
  let ultima = -Infinity;
  let fin = 0;
  let juntas = 0;
  let compas = -1;

  const cerrar = () => {
    // Un rasgueo es acorde con 3 cuerdas; sueltas hacen falta 4, para no ver acordes en un solo.
    if (forma.size >= 3 && (juntas >= 3 || forma.size >= 4)) {
      const nombre = nombrarAcorde([...forma].map(([c, f]) => afinacion[c - 1]! + f));
      if (nombre) {
        const trastes = afinacion.map((_, i) => forma.get(i + 1) ?? null);
        const antes = salida[salida.length - 1];
        const choca = antes?.forma.some(
          (f, i) => f !== null && trastes[i] !== null && f !== trastes[i],
        );
        if (antes && antes.cifrado === nombre.cifrado && !choca && inicio - antes.end < PAUSA) {
          antes.forma = antes.forma.map((f, i) => f ?? trastes[i]!);
          antes.end = fin;
        } else salida.push({ start: inicio, end: fin, ...nombre, forma: trastes });
      }
    }
    forma = new Map();
    juntas = 0;
  };

  for (let i = 0; i < orden.length;) {
    let j = i + 1;
    while (j < orden.length && orden[j]!.start - orden[j - 1]!.start <= JUNTAS) j++;
    const grupo = orden.slice(i, j);
    i = j;
    const t = grupo[0]!.start;
    let c = compas;
    while (c + 1 < compases.length && compases[c + 1]! <= t + 0.02) c++;
    const compasNuevo = c !== compas;
    compas = c;

    const choca = grupo.some((n) => (forma.get(n.string!) ?? n.fret!) !== n.fret!);
    const cuerdaNueva = grupo.some((n) => !forma.has(n.string!));
    const pisados = [...forma.values(), ...grupo.map((n) => n.fret!)].filter((f) => f > 0);
    const lejos = pisados.length > 0 && Math.max(...pisados) - Math.min(...pisados) > ALCANCE;
    if (choca || lejos || t - ultima > PAUSA || (compasNuevo && cuerdaNueva)) cerrar();
    if (forma.size === 0) inicio = t;
    for (const n of grupo) forma.set(n.string!, n.fret!);
    juntas = Math.max(juntas, new Set(grupo.map((n) => n.string)).size);
    ultima = grupo[grupo.length - 1]!.start;
    fin = Math.max(...grupo.map((n) => n.end));
  }
  cerrar();
  return salida;
}
