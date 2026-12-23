import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  Group,
  Points,
  PointsMaterial,
  SRGBColorSpace,
  Sprite,
  SpriteMaterial,
} from 'three';

/**
 * El espacio donde flotan la guitarra y la batería (como Whammy): estrellas fijas alrededor y unas nubes de color
 * muy tenues. Sin niebla, para que se vean lejos. Siempre igual (semilla fija).
 */
export function espacio(): Group {
  const grupo = new Group();
  let semilla = 20261220;
  const azar = () => {
    semilla = (semilla * 1664525 + 1013904223) % 4294967296;
    return semilla / 4294967296;
  };
  const cuantas = 1800;
  const pos = new Float32Array(cuantas * 3);
  const col = new Float32Array(cuantas * 3);
  const tonos = [
    new Color(0xffffff),
    new Color(0xbfd4ff),
    new Color(0xffd9a8),
    new Color(0xd9c2ff),
  ];
  for (let i = 0; i < cuantas; i++) {
    // Repartidas en una cáscara alrededor del instrumento.
    const u = azar() * 2 - 1;
    const a = azar() * Math.PI * 2;
    const r = 3 + azar() * 5;
    const h = Math.sqrt(1 - u * u);
    pos[i * 3] = 0.45 + r * h * Math.cos(a);
    pos[i * 3 + 1] = r * u;
    pos[i * 3 + 2] = r * h * Math.sin(a);
    const c = tonos[Math.floor(azar() * tonos.length)]!.clone().multiplyScalar(
      0.45 + azar() * 0.55,
    );
    col[i * 3] = c.r;
    col[i * 3 + 1] = c.g;
    col[i * 3 + 2] = c.b;
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(pos, 3));
  geo.setAttribute('color', new BufferAttribute(col, 3));
  const estrellas = new Points(
    geo,
    new PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true, fog: false }),
  );
  grupo.add(estrellas);
  // Nubes: manchas suaves de magenta y cian, muy transparentes.
  const nube = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new CanvasTexture(c);
    tex.colorSpace = SRGBColorSpace;
    return tex;
  })();
  const nubes: [number, number, number, number, number][] = [
    [0xff4fd8, -4, 1.5, -6, 6],
    [0x2ee6ff, 5.5, -1, -5.5, 6],
    [0x7a6cff, 0.5, 4, 6.5, 7],
  ];
  for (const [color, x, y, z, tam] of nubes) {
    const s = new Sprite(
      new SpriteMaterial({
        map: nube,
        color,
        transparent: true,
        opacity: 0.08,
        depthWrite: false,
        blending: AdditiveBlending,
        fog: false,
      }),
    );
    s.position.set(x, y, z);
    s.scale.set(tam, tam, 1);
    grupo.add(s);
  }
  return grupo;
}
