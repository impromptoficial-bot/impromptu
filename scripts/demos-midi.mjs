// Genera los MIDIs de prueba de guitarra, bajo y batería (fase 9) en fixtures/demos.
// Son piezas propias, o arreglos propios de canciones de dominio público: se pueden publicar. Uso: node scripts/demos-midi.mjs
import { mkdirSync, writeFileSync } from 'node:fs';

const PPQ = 480;
const vlq = (n) => {
  const b = [n & 0x7f];
  while ((n >>= 7)) b.unshift((n & 0x7f) | 0x80);
  return b;
};

/** `notas`: [altura, inicio (negras), duración (negras), fuerza]. */
function midi({ nombre, canal, programa, bpm, notas, compas = [4, 4] }) {
  const us = Math.round(60_000_000 / bpm);
  const ev = [0x00, 0xff, 0x03, nombre.length, ...Buffer.from(nombre, 'latin1')];
  ev.push(0x00, 0xff, 0x51, 0x03, (us >> 16) & 0xff, (us >> 8) & 0xff, us & 0xff);
  ev.push(0x00, 0xff, 0x58, 0x04, compas[0], Math.log2(compas[1]), compas[1] === 8 ? 36 : 24, 8);
  ev.push(0x00, 0xc0 | canal, programa);
  const todos = [];
  for (const [p, t, d, v] of notas) {
    const a = Math.round(t * PPQ);
    todos.push([a, 1, p, v]);
    todos.push([a + Math.max(1, Math.round(d * PPQ)), 0, p, 0]);
  }
  todos.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  let ultimo = 0;
  for (const [t, on, p, v] of todos) {
    ev.push(...vlq(t - ultimo), (on ? 0x90 : 0x80) | canal, p, v);
    ultimo = t;
  }
  ev.push(0x00, 0xff, 0x2f, 0x00);
  const len = Buffer.alloc(4);
  len.writeUInt32BE(ev.length);
  const cab = Buffer.from([0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 0, 0, 1, PPQ >> 8, PPQ & 0xff]);
  return Buffer.concat([cab, Buffer.from('MTrk'), len, Buffer.from(ev)]);
}

// Guitarra: arpegios de La menor, Fa, Do y Sol (dos compases cada uno) y al final un rasgueo.
const acordes = {
  Am: [45, 52, 57, 60, 64],
  F: [41, 48, 53, 57, 60, 65],
  C: [48, 52, 55, 60, 64],
  G: [43, 47, 50, 55, 59, 67],
};
const guitarra = [];
let t = 0;
for (const nombre of ['Am', 'F', 'C', 'G', 'Am', 'F', 'C', 'G']) {
  const a = acordes[nombre];
  const patron = [0, 2, 3, 4, 3, 2, 1, 2];
  for (let i = 0; i < 8; i++)
    guitarra.push([a[patron[i] % a.length], t + i * 0.5, 0.9, 70 + (i === 0 ? 25 : 0)]);
  t += 4;
}
for (const nombre of ['Am', 'F', 'C', 'G']) {
  for (const golpe of [0, 1, 1.5, 2.5, 3]) {
    // Rasgueo: las cuerdas una tras otra, muy seguidas; en el contratiempo, hacia arriba
    // (de la aguda a la grave).
    const arriba = golpe % 1 !== 0;
    const n = acordes[nombre].length;
    acordes[nombre].forEach((p, i) =>
      guitarra.push([p, t + golpe + (arriba ? n - 1 - i : i) * 0.03, 0.45, golpe === 0 ? 105 : 80]),
    );
  }
  t += 4;
}
guitarra.push(...acordes.Am.map((p, i) => [p, t + i * 0.04, 3.5, 100]));

// Guitarra: melodía sencilla en la posición 5.
const melodia = [69, 72, 74, 76, 74, 72, 69, 67, 69, 72, 76, 79, 76, 74, 72, 69];
const guitarraMelodia = melodia.map((p, i) => [p, i * 0.5, 0.45, 85]);

// Bajo: tónica y quinta en corcheas (La, Fa, Do, Sol).
const bajo = [];
t = 0;
for (const raiz of [33, 29, 36, 31, 33, 29, 36, 31]) {
  for (let i = 0; i < 8; i++)
    bajo.push([i % 4 === 3 ? raiz + 7 : raiz, t + i * 0.5, 0.45, i % 2 ? 80 : 100]);
  t += 4;
}

// Batería rock: bombo en 1 y 3, caja en 2 y 4, hi-hat en corcheas; crash al empezar y un fill
// de toms al final de cada 4 compases.
const rock = [];
for (let c = 0; c < 8; c++) {
  const b = c * 4;
  if (c % 4 === 0) rock.push([49, b, 0.25, 110]);
  const fill = c % 4 === 3;
  for (let i = 0; i < 8; i++) {
    const x = b + i * 0.5;
    if (fill && i >= 4) continue;
    rock.push([42, x, 0.25, i % 2 ? 70 : 95]);
  }
  rock.push([36, b, 0.25, 110], [36, b + 2, 0.25, 105], [36, b + 2.5, 0.25, 90]);
  rock.push([38, b + 1, 0.25, 110]);
  if (!fill) rock.push([38, b + 3, 0.25, 110]);
  else
    for (const [p, k] of [
      [50, 0],
      [50, 1],
      [47, 2],
      [47, 3],
      [43, 4],
      [43, 5],
      [38, 6],
      [38, 7],
    ])
      rock.push([p, b + 2 + k * 0.25, 0.2, 100]);
}
rock.push([49, 32, 0.25, 120], [36, 32, 0.25, 120]);

// Batería funk: hi-hat en semicorcheas con acentos, caja con notas fantasma y un hi-hat abierto.
const funk = [];
for (let c = 0; c < 8; c++) {
  const b = c * 4;
  for (let i = 0; i < 16; i++) {
    const x = b + i * 0.25;
    funk.push([i === 14 ? 46 : 42, x, 0.2, i % 4 === 0 ? 100 : i % 2 ? 55 : 75]);
  }
  for (const k of [0, 0.75, 2.5]) funk.push([36, b + k, 0.2, 110]);
  funk.push([38, b + 1, 0.2, 115], [38, b + 3, 0.2, 115]);
  for (const k of [1.75, 2.25, 3.75]) funk.push([38, b + k, 0.2, 35]);
}

// Guitarra: rasgueo clásico (pedido de Jacobo, para ver las flechas): abajo, abajo-arriba,
// arriba-abajo-arriba, sobre Sol, Do, Re y Mim; abajo de la 6.ª a la 1.ª cuerda, arriba al revés.
const rasgueoAcordes = [
  [43, 47, 50, 55, 59, 67], // Sol
  [48, 52, 55, 60, 64], // Do
  [50, 57, 62, 66], // Re
  [40, 47, 52, 55, 59, 64], // Mim
];
const rasgueo = [];
let tr = 0;
for (let vuelta = 0; vuelta < 2; vuelta++) {
  for (const acorde of rasgueoAcordes) {
    for (const [pulso, abajo] of [
      [0, true],
      [1, true],
      [1.5, false],
      [2.5, false],
      [3, true],
      [3.5, false],
    ]) {
      const cuerdas = abajo ? acorde : [...acorde].reverse().slice(0, 4);
      cuerdas.forEach((p, i) =>
        rasgueo.push([p, tr + pulso * 0.5 + i * 0.015, 0.4, abajo ? 100 : 75]),
      );
    }
    tr += 2;
  }
}

// "La casa del sol naciente" (tradicional, dominio público), arreglo propio en 6/8 para guitarra,
// bajo y batería. Arpegios, rasgueos, un solo con ligados y deslizamientos, y otra vez rasgueos:
// una canción entera para ver y oír los tres instrumentos. El tiempo va en corcheas (CO).
const CO = 0.5;
const COMPAS = 6 * CO;
const casaAcordes = {
  Am: [45, 52, 57, 60, 64],
  C: [48, 52, 55, 60, 64],
  D: [50, 57, 62, 66],
  F: [41, 48, 53, 57, 60, 65],
  E: [40, 47, 52, 56, 59, 64],
};
const casaVuelta = 'Am C D F Am C E E Am C D F Am E Am E'.split(' ');
const casaGuitarra = [];
const casaRasgueo = (b, nombre) => {
  const acorde = casaAcordes[nombre];
  // Abajo, abajo, arriba, abajo, arriba: el primero más fuerte y todas las cuerdas.
  for (const [c, abajo, v] of [
    [0, true, 108],
    [2, true, 84],
    [3, false, 74],
    [4, true, 92],
    [5, false, 72],
  ]) {
    const cuerdas = abajo ? acorde : [...acorde].reverse().slice(0, 4);
    const largo = (c === 0 ? 1.85 : 0.9) * CO;
    cuerdas.forEach((p, i) => casaGuitarra.push([p, b + c * CO + i * 0.028, largo - i * 0.028, v]));
  }
};
const casaArpegio = (b, nombre) => {
  const a = casaAcordes[nombre];
  const n = a.length;
  [0, n - 3, n - 2, n - 1, n - 2, n - 3].forEach((k, i) =>
    // Las cuerdas quedan sonando hasta el siguiente compás, menos la que se repite.
    casaGuitarra.push([a[k], b + i * CO, (i === 0 ? 5.8 : i < 3 ? 1.9 : 1.6) * CO, i ? 72 : 96]),
  );
};
// Solo: [altura, corchea, duración, fuerza] por compás. Una nota pegada a la anterior y más suave
// es un ligado; un salto pegado de tres o más trastes, un deslizamiento.
const casaSolo = [
  [
    [69, 0, 2, 100],
    [71, 2, 1, 70],
    [72, 3, 3, 96],
  ],
  [
    [76, 0, 2, 100],
    [74, 2, 1, 74],
    [72, 3, 1, 92],
    [74, 4, 2, 72],
  ],
  [
    [69, 0, 3, 98],
    [66, 3, 1, 88],
    [69, 4, 2, 90],
  ],
  [
    [81, 0, 2, 108],
    [79, 2, 1, 76],
    [77, 3, 1, 94],
    [76, 4, 2, 72],
  ],
  [
    [76, 0, 1, 100],
    [77, 1, 1, 72],
    [76, 2, 1, 70],
    [72, 3, 3, 94],
  ],
  [
    [67, 0, 2, 96],
    [72, 2, 1, 94],
    [76, 3, 3, 98],
  ],
  [
    [71, 0, 3, 100],
    [68, 3, 1, 88],
    [71, 4, 2, 92],
  ],
  [
    [64, 0, 1, 90],
    [68, 1, 1, 92],
    [71, 2, 1, 94],
    [76, 3, 3, 104],
  ],
  [
    [81, 0, 2, 110],
    [79, 2, 1, 78],
    [81, 3, 3, 98],
  ],
  [
    [79, 0, 1, 104],
    [76, 1, 2, 88],
    [74, 3, 1, 96],
    [72, 4, 2, 72],
  ],
  [
    [74, 0, 1, 100],
    [76, 1, 1, 72],
    [78, 2, 1, 70],
    [81, 3, 3, 104],
  ],
  [
    [84, 0, 3, 112],
    [81, 3, 1, 94],
    [77, 4, 2, 90],
  ],
  [
    [76, 0, 1, 104],
    [74, 1, 1, 74],
    [72, 2, 1, 92],
    [71, 3, 1, 72],
    [69, 4, 2, 90],
  ],
  [
    [68, 0, 2, 98],
    [71, 2, 1, 92],
    [74, 3, 3, 98],
  ],
  [
    [72, 0, 1, 100],
    [71, 1, 1, 72],
    [69, 2, 4, 96],
  ],
  [
    [64, 0, 1, 94],
    [68, 1, 1, 96],
    [71, 2, 1, 98],
    [76, 3, 1, 104],
    [80, 4, 2, 110],
  ],
];
const casaPlan = [
  ...casaVuelta.map((a) => ['arpegio', a]),
  ...casaVuelta.map((a) => ['rasgueo', a]),
  ...casaVuelta.map((a, i) => ['solo', a, i]),
  ...casaVuelta.slice(8).map((a) => ['rasgueo', a]),
];
const casaBajo = [];
const casaBateria = [];
const casaRaiz = { Am: 33, C: 36, D: 38, F: 29, E: 28 };
casaPlan.forEach(([parte, acorde, i], c) => {
  const b = c * COMPAS;
  if (parte === 'arpegio') casaArpegio(b, acorde);
  else if (parte === 'rasgueo') casaRasgueo(b, acorde);
  else for (const [p, x, d, v] of casaSolo[i]) casaGuitarra.push([p, b + x * CO, d * CO, v]);

  const sigue = casaPlan[c + 1]?.[1] ?? 'Am';
  const r = casaRaiz[acorde];
  if (parte === 'arpegio') {
    if (c >= 8) casaBajo.push([r, b, 5.5 * CO, 88]);
  } else {
    // Tónica, quinta, octava y una nota de paso hacia el acorde que sigue.
    const paso = casaRaiz[sigue] > r ? casaRaiz[sigue] - 1 : casaRaiz[sigue] + 1;
    casaBajo.push([r, b, 1.9 * CO, 108], [r + 7, b + 2 * CO, 0.9 * CO, 84]);
    casaBajo.push(
      [r + 12, b + 3 * CO, 1.9 * CO, 98],
      [Math.max(28, paso), b + 5 * CO, 0.9 * CO, 80],
    );
  }

  if (c < 8) return;
  const entrada = parte === 'arpegio';
  const relleno = c % 8 === 7;
  if (!entrada && c % 8 === 0) casaBateria.push([49, b, 0.25, 116]);
  for (let k = 0; k < 6; k++) {
    if (relleno && k >= 3) break;
    // En el solo se pasa al ride; el hi-hat se abre justo antes de cerrar cada cuatro compases.
    const plato = parte === 'solo' ? 51 : c % 4 === 3 && k === 5 ? 46 : 42;
    casaBateria.push([plato, b + k * CO, 0.2, k % 3 === 0 ? 96 : 66]);
  }
  casaBateria.push([36, b, 0.2, 112]);
  if (entrada) return;
  casaBateria.push([36, b + 2.5 * CO, 0.2, 78]);
  if (!relleno) casaBateria.push([38, b + 3 * CO, 0.2, 112], [36, b + 5 * CO, 0.2, 88]);
  else
    [38, 38, 50, 47, 43, 43].forEach((p, k) =>
      casaBateria.push([p, b + 3 * CO + k * 0.25, 0.2, 96 + k * 4]),
    );
});
{
  const fin = casaPlan.length * COMPAS;
  casaAcordes.Am.forEach((p, i) => casaGuitarra.push([p, fin + i * 0.05, 4 - i * 0.05, 104]));
  casaBajo.push([33, fin, 4, 108]);
  casaBateria.push([49, fin, 0.25, 120], [36, fin, 0.25, 118]);
}
const casa = (archivo, instrumento, canal, programa, notas) => ({
  archivo: `${archivo}-la-casa-del-sol-naciente`,
  nombre: `${instrumento}: La casa del sol naciente`,
  canal,
  programa,
  bpm: 112,
  compas: [6, 8],
  notas,
});

const piezas = [
  casa('guitarra', 'Guitarra', 0, 25, casaGuitarra),
  casa('bajo', 'Bajo', 0, 33, casaBajo),
  casa('bateria', 'Bateria', 9, 0, casaBateria),
  {
    archivo: 'guitarra-rasgueo',
    nombre: 'Guitarra: rasgueo',
    canal: 0,
    programa: 25,
    bpm: 120,
    notas: rasgueo,
  },
  {
    archivo: 'guitarra-arpegios',
    nombre: 'Guitarra: arpegios',
    canal: 0,
    programa: 25,
    bpm: 90,
    notas: guitarra,
  },
  {
    archivo: 'guitarra-melodia',
    nombre: 'Guitarra: melodia',
    canal: 0,
    programa: 24,
    bpm: 100,
    notas: guitarraMelodia,
  },
  { archivo: 'bajo-rock', nombre: 'Bajo: rock', canal: 0, programa: 33, bpm: 110, notas: bajo },
  {
    archivo: 'bateria-rock',
    nombre: 'Bateria: rock',
    canal: 9,
    programa: 0,
    bpm: 110,
    notas: rock,
  },
  { archivo: 'bateria-funk', nombre: 'Bateria: funk', canal: 9, programa: 0, bpm: 96, notas: funk },
];
mkdirSync('fixtures/demos', { recursive: true });
for (const p of piezas) {
  writeFileSync(`fixtures/demos/${p.archivo}.mid`, midi(p));
  process.stdout.write(`fixtures/demos/${p.archivo}.mid (${p.notas.length} notas)\n`);
}
