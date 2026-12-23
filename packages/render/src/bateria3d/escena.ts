import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CapsuleGeometry,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Euler,
  FogExp2,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Quaternion,
  RingGeometry,
  SRGBColorSpace,
  Scene,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import type { Texture } from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import type { Take } from '@impromptu/core';
import { PIEZAS_BATERIA } from '@impromptu/core';
import { espacio } from '../guitarra3d/espacio';
import { estudio } from '../guitarra3d/estudio';
import { PasoEscena } from '../guitarra3d/pasoEscena';
import { Ritmo } from '../guitarra3d/ritmo';
import { COLOR_PIEZA, carrilesBateria } from '../instrumentos';
import type { Baqueta } from '../baquetas';
import { LACAS_BATERIA, armarBateria, armarTarima } from './cuerpo';
import type { Cuerpo, LacaBateria } from './cuerpo';
import {
  LARGO_BAQUETA,
  apertura,
  destello,
  haciaLaMano,
  maza,
  mecer,
  moverBaqueta,
  ultimo,
} from './golpes3d';
import type { Golpe3D, LugarGolpe } from './golpes3d';
import { giro, normal, pieza3d, puntoGolpe } from './kit';
import type { Pieza3D } from './kit';

export type CamaraBateria = 'baterista' | 'publico' | 'arriba';

export interface OpcionesBateria3D {
  width: number;
  height: number;
  resolution?: number;
  /** En pantalla y en tiempo real: baja la calidad si el equipo no alcanza a ir fluido. */
  enVivo?: boolean;
}

/** Segundos que se ve un golpe antes de llegar y desde qué altura cae (m). */
const VENTANA = 2;
const ALTURA_CAIDA = 1.15;
/** En vertical sobra pantalla hacia arriba: caen desde más alto y se ven más separados. */
const ALTURA_VERTICAL = 2.1;
/** Desde arriba los golpes vienen hacia la cámara: más bajos, para que no tapen el kit. */
const ALTURA_ARRIBA = 0.5;
const MAX_GOLPES = 160;
/** La entrada de la cámara y el aire que deja antes del primer golpe (igual que la guitarra). */
const INTRO = 3.2;
const RESPIRO = 1.4;
/** Chispas por golpe y cuánto viven. */
const CHISPAS = 12;
const VIDA_CHISPA = 0.55;
const MAX_CHISPAS = 480;
/** La letra de la baqueta sale solo cuando el golpe está cerca. */
const CERCA = 0.9;
const LETRAS = 14;
const NEGRO = new Color(0x000000);

interface GolpeVisible extends Golpe3D {
  indice: number;
  baqueta?: Baqueta;
}

interface Marca {
  pieza: Pieza3D;
  punto: Vector3;
  color: Color;
  golpes: GolpeVisible[];
  /** Cuánto alumbra: un color claro sobre un parche blanco encandila. */
  brillo: number;
  /** Luz sobre el parche o el platillo al golpear. */
  luz: Mesh<CircleGeometry, MeshBasicMaterial> | null;
  /** Aro que se cierra cuando viene el golpe y aro que se abre al sonar. */
  mira: Mesh<RingGeometry, MeshBasicMaterial>;
  onda: Mesh<RingGeometry, MeshBasicMaterial>;
}

/** Hacia dónde mira cada cámara y cuánto del kit tiene que caber (mitad del ancho y del alto). */
const CAMARAS: Readonly<
  Record<
    CamaraBateria,
    { dir: [number, number, number]; mira: [number, number, number]; cabe: [number, number] }
  >
> = {
  baterista: { dir: [0.03, 0.62, 1], mira: [0.03, 0.98, -0.02], cabe: [1.02, 0.72] },
  publico: { dir: [-0.42, 0.3, -1], mira: [0, 0.8, -0.05], cabe: [1.05, 0.98] },
  arriba: { dir: [0, 1, 0.12], mira: [0.03, 0.8, 0], cabe: [1.02, 0.66] },
};

/**
 * La batería en 3D: el kit completo sobre una tarima, con los golpes cayendo sobre cada pieza, las
 * baquetas que los tocan (con la mano que toca, `baquetas.ts`), platillos que se mecen, hi-hat que
 * abre y pedal que golpea. Misma forma de uso que `Guitarra3D`, para el estudio y el video.
 */
export class Bateria3D {
  readonly canvas: HTMLCanvasElement;
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(34, 16 / 9, 0.05, 30);
  private readonly composer: EffectComposer;
  private readonly bloom: UnrealBloomPass;
  private readonly pasoEscena: PasoEscena;
  private readonly ritmo: Ritmo | null;
  private readonly cuerpo: Cuerpo;
  private readonly filo: MeshStandardMaterial;
  private readonly marcas = new Map<string, Marca>();
  private readonly fichas: InstancedMesh;
  private readonly aros: InstancedMesh;
  private readonly barras: InstancedMesh;
  private readonly estelas: InstancedMesh;
  private readonly chispas: Points<BufferGeometry, PointsMaterial>;
  private readonly baquetas: Record<'R' | 'L', Group>;
  private readonly hombros = { R: new Vector3(0.22, 0.95, 0.8), L: new Vector3(-0.3, 0.95, 0.8) };
  private readonly letras: Sprite[] = [];
  private readonly texturas = new Map<string, Texture>();
  private golpes: GolpeVisible[] = [];
  private manos: Record<'R' | 'L', GolpeVisible[]> = { R: [], L: [] };
  private camara: CamaraBateria = 'baterista';
  private intro = true;
  private verBaquetas = true;
  private antes = 0;

  private constructor(opts: OpcionesBateria3D) {
    this.renderer = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(opts.resolution ?? Math.min(1.5, globalThis.devicePixelRatio || 1));
    this.renderer.setSize(opts.width, opts.height, false);
    this.renderer.outputColorSpace = SRGBColorSpace;
    this.renderer.toneMapping = ACESFilmicToneMapping;
    this.canvas = this.renderer.domElement;
    // Las sombras se calculan una sola vez: lo que da sombra está quieto.
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = true;

    this.scene.background = new Color(0x0d0718);
    this.scene.fog = new FogExp2(0x0d0718, 0.09);
    this.scene.environment = estudio(this.renderer);
    this.scene.environmentIntensity = 0.8;
    this.scene.add(new AmbientLight(0x7a6cff, 0.3));
    const sol = new DirectionalLight(0xfff1dd, 1.7);
    sol.position.set(0.9, 3, 1.4);
    sol.castShadow = true;
    sol.shadow.mapSize.set(2048, 2048);
    sol.shadow.bias = -0.0006;
    sol.shadow.normalBias = 0.006;
    Object.assign(sol.shadow.camera, {
      left: -1.5,
      right: 1.5,
      top: 1.5,
      bottom: -1.5,
      near: 1,
      far: 6,
    });
    this.scene.add(sol);
    // Los mismos bordes de neón de la guitarra: recortan el kit contra el espacio.
    const cian = new DirectionalLight(0x2ee6ff, 0.8);
    cian.position.set(-1.4, 0.7, -1.4);
    const magenta = new DirectionalLight(0xff4fd8, 0.6);
    magenta.position.set(1.6, 0.6, -1.1);
    this.scene.add(cian, magenta, espacio());

    const tarima = armarTarima();
    this.filo = tarima.filo;
    this.cuerpo = armarBateria();
    this.scene.add(tarima.grupo, this.cuerpo.grupo);

    const brillo = resplandor();
    this.texturas.set('brillo', brillo);
    PIEZAS_BATERIA.forEach((p, i) => {
      const x = pieza3d(p.id);
      if (x) this.marcas.set(p.id, this.crearMarca(x, new Color(COLOR_PIEZA[i]), brillo));
    });

    // Los golpes se dibujan todos juntos (una llamada por forma), no uno por uno.
    const pasta = new MeshStandardMaterial({ roughness: 0.32, metalness: 0.1 });
    pasta.onBeforeCompile = (s) => {
      s.fragmentShader = s.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        'totalEmissiveRadiance += diffuseColor.rgb * 0.42;',
      );
    };
    const luz = new MeshBasicMaterial({
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
      blending: AdditiveBlending,
      fog: false,
    });
    const lote = (g: BufferGeometry, m: MeshStandardMaterial | MeshBasicMaterial) => {
      const malla = new InstancedMesh(g, m, MAX_GOLPES);
      malla.frustumCulled = false;
      malla.count = 0;
      malla.setColorAt(0, NEGRO);
      this.scene.add(malla);
      return malla;
    };
    this.fichas = lote(new CylinderGeometry(0.046, 0.05, 0.016, 36), pasta);
    this.aros = lote(new TorusGeometry(0.043, 0.0085, 12, 40).rotateX(Math.PI / 2), pasta);
    this.barras = lote(new CapsuleGeometry(0.011, 0.4, 6, 16).rotateZ(Math.PI / 2), pasta);
    this.estelas = lote(
      new CylinderGeometry(0.004, 0.034, 1, 16, 1, true).translate(0, 0.5, 0),
      luz,
    );

    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(new Float32Array(MAX_CHISPAS * 3), 3));
    geo.setAttribute('color', new BufferAttribute(new Float32Array(MAX_CHISPAS * 3), 3));
    this.chispas = new Points(
      geo,
      new PointsMaterial({
        size: 0.017,
        map: brillo,
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
      }),
    );
    this.chispas.frustumCulled = false;
    this.scene.add(this.chispas);

    this.baquetas = { R: this.crearBaqueta(0xff9f1c), L: this.crearBaqueta(0x2ee6ff) };
    for (let i = 0; i < LETRAS; i++) {
      const s = new Sprite(new SpriteMaterial({ transparent: true, depthTest: false, fog: false }));
      s.scale.set(0.062, 0.062, 1);
      s.renderOrder = 20;
      s.visible = false;
      this.letras.push(s);
      this.scene.add(s);
    }

    this.composer = new EffectComposer(this.renderer);
    this.pasoEscena = new PasoEscena(this.scene, this.camera);
    this.composer.addPass(this.pasoEscena);
    this.ritmo = opts.enVivo ? new Ritmo() : null;
    this.bloom = new UnrealBloomPass(new Vector2(opts.width, opts.height), 0.45, 0.4, 0.95);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    this.resize(opts.width, opts.height);
  }

  static async create(opts: OpcionesBateria3D): Promise<Bateria3D> {
    return new Bateria3D(opts);
  }

  setTake(take: Take | null): void {
    const c = carrilesBateria(take?.tracks ?? []);
    this.golpes = c.notas.map((n) => {
      const m = c.meta.get(n.id);
      return {
        t: n.start,
        pieza: PIEZAS_BATERIA[n.pitch]!.id,
        fuerza: Math.max(0.15, Math.min(1, n.velocity / 127)),
        indice: n.pitch,
        ...(m?.abierto ? { abierto: true } : {}),
        ...(m?.baqueta ? { baqueta: m.baqueta } : {}),
      };
    });
    for (const [id, m] of this.marcas) m.golpes = this.golpes.filter((g) => g.pieza === id);
    for (const mano of ['R', 'L'] as const)
      this.manos[mano] = this.golpes.filter((g) => g.baqueta === mano);
    this.antes = Math.max(0, INTRO + RESPIRO - (this.golpes[0]?.t ?? INTRO + RESPIRO));
  }

  setCamara(c: CamaraBateria): void {
    this.camara = c;
  }

  setIntro(on: boolean): void {
    this.intro = on;
  }

  /** Las baquetas que tocan y la letra (R, L) de cada golpe que viene. */
  setBaquetas(on: boolean): void {
    this.verBaquetas = on;
  }

  setLaca(l: LacaBateria): void {
    this.cuerpo.laca.color.set(LACAS_BATERIA[l]);
  }

  /** Segundos que la intro necesita antes del inicio de la pieza: el reloj arranca en `-entrada`. */
  get entrada(): number {
    return this.intro ? this.antes : 0;
  }

  resize(width: number, height: number): void {
    const w = Math.max(1, Math.floor(width));
    const h = Math.max(1, Math.floor(height));
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.bloom.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  render(t: number): void {
    this.moverPiezas(t);
    this.moverGolpes(t);
    this.moverChispas(t);
    this.moverBaquetas(t);
    this.colocarCamara(t);
    if (this.ritmo) this.pasoEscena.suavizado = this.ritmo.suavizado(t, performance.now());
    this.composer.render();
  }

  destroy(): void {
    this.pasoEscena.dispose();
    this.composer.dispose();
    this.cuerpo.destruir();
    this.scene.environment?.dispose();
    for (const m of [this.fichas, this.aros, this.barras, this.estelas]) m.dispose();
    this.scene.traverse((o) => {
      const m = o as Mesh<BufferGeometry, MeshBasicMaterial>;
      m.geometry?.dispose();
      if (m.material && !Array.isArray(m.material)) {
        m.material.map?.dispose();
        m.material.dispose();
      }
    });
    for (const x of this.texturas.values()) x.dispose();
    this.renderer.dispose();
  }

  // ------------------------------------------------------------------------------ montaje

  private crearMarca(x: Pieza3D, color: Color, brillo: Texture): Marca {
    const punto = puntoGolpe(x);
    const aditivo = (extra: object = {}) =>
      new MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: AdditiveBlending,
        side: 2,
        ...extra,
      });
    const orientar = (m: Mesh, alto: number, en: Vector3) => {
      m.rotation.copy(giro(x));
      m.position.copy(en).addScaledVector(normal(x), alto);
      this.scene.add(m);
    };
    const grande = x.tipo === 'bombo' ? x.r : x.r * (x.tipo === 'pie' ? 1.4 : 1);
    const luz = new Mesh(
      new CircleGeometry(grande, 48).rotateX(-Math.PI / 2),
      aditivo({ map: brillo }),
    );
    orientar(luz, x.tipo === 'platillo' ? x.r * 0.12 : 0.004, x.centro);
    if (x.tipo === 'bombo') {
      // El parche del bombo mira al baterista.
      luz.rotation.set(Math.PI / 2, 0, 0);
      luz.position.set(x.centro.x, x.centro.y, x.centro.z + 0.012);
    }
    const mira = new Mesh(new RingGeometry(0.052, 0.058, 48).rotateX(-Math.PI / 2), aditivo());
    const onda = new Mesh(new RingGeometry(0.05, 0.06, 48).rotateX(-Math.PI / 2), aditivo());
    const alto = x.tipo === 'platillo' ? 0.02 : 0.006;
    orientar(mira, alto, punto);
    orientar(onda, alto, punto);
    const claro = 0.3 * color.r + 0.59 * color.g + 0.11 * color.b;
    const fuerza = (x.tipo === 'platillo' ? 0.5 : 0.8) * (1 - 0.65 * claro);
    return { pieza: x, punto, color, brillo: fuerza, golpes: [], luz, mira, onda };
  }

  private crearBaqueta(color: number): Group {
    const g = new Group();
    const madera = new MeshPhysicalMaterial({
      color: 0xd9a566,
      roughness: 0.42,
      clearcoat: 0.6,
      clearcoatRoughness: 0.25,
    });
    // Eje en y, con la punta en el origen y el mango hacia arriba.
    const cuello = new Mesh(new CylinderGeometry(0.0072, 0.0032, 0.09, 16), madera);
    cuello.position.y = 0.055;
    const cuerpo = new Mesh(new CylinderGeometry(0.0074, 0.0074, 0.32, 16), madera);
    cuerpo.position.y = 0.26;
    const tope = new Mesh(new SphereGeometry(0.0074, 16, 10), madera);
    tope.position.y = 0.42;
    const punta = new Mesh(new SphereGeometry(0.0062, 18, 14).scale(1, 1.5, 1), madera);
    punta.position.y = 0.008;
    // Cinta de color en el mango: ámbar la derecha y cian la izquierda.
    const cinta = new Mesh(
      new CylinderGeometry(0.0079, 0.0079, 0.05, 16),
      new MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.7, roughness: 0.5 }),
    );
    cinta.position.y = LARGO_BAQUETA - 0.02;
    g.add(cuello, cuerpo, tope, punta, cinta);
    this.scene.add(g);
    return g;
  }

  private letra(texto: string): Texture {
    const hecha = this.texturas.get(texto);
    if (hecha) return hecha;
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d')!;
    x.font = '700 96px "Space Grotesk", "Archivo", sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.lineWidth = 16;
    x.lineJoin = 'round';
    x.strokeStyle = 'rgba(12,8,20,0.9)';
    x.strokeText(texto, 64, 68);
    x.fillStyle = '#ffffff';
    x.fillText(texto, 64, 68);
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    this.texturas.set(texto, t);
    return t;
  }

  // -------------------------------------------------------------------------- movimiento

  private moverPiezas(t: number): void {
    for (const [id, m] of this.marcas) {
      const fuerte = destello(m.golpes, t);
      if (m.luz) m.luz.material.opacity = fuerte * m.brillo;
      const i = ultimo(m.golpes, t);
      const a = m.golpes[i];
      const b = m.golpes[i + 1];
      const falta = b ? b.t - t : Number.POSITIVE_INFINITY;
      const k = Math.max(0, 1 - falta / 0.7);
      m.mira.visible = k > 0;
      m.mira.material.opacity = 0.75 * k;
      const ancho = m.pieza.tipo === 'bombo' ? 1.5 : 1;
      m.mira.scale.setScalar(ancho * (2.1 - 1.1 * k));
      const o = a ? (t - a.t) / 0.4 : 1;
      m.onda.visible = o < 1;
      m.onda.material.opacity = 0.85 * (1 - o) * (a?.fuerza ?? 0);
      const tope = m.pieza.tipo === 'tambor' ? m.pieza.r / 0.06 : 3.2;
      m.onda.scale.setScalar(1 + (tope - 1) * (1 - (1 - o) ** 2));
      const g = this.cuerpo.platillos.get(id);
      if (g) {
        // Se inclina hacia donde le pegan (el borde de adelante baja) y vuelve.
        const e =
          id === 'hihat' ? 0.035 + 0.05 * apertura(m.golpes, t) : id === 'crash' ? 0.2 : 0.1;
        g.rotation.copy(giro(m.pieza));
        g.rotation.x += mecer(m.golpes, t, e);
      }
    }
    const hh = this.marcas.get('hihat');
    if (hh) this.cuerpo.hihatArriba.position.y = hh.pieza.centro.y + 0.03 * apertura(hh.golpes, t);
    const bombo = this.marcas.get('bombo')?.golpes ?? [];
    this.cuerpo.maza.rotation.x = 0.02 + 0.75 * maza(bombo, t);
    this.filo.emissiveIntensity = 0.8 + 1.6 * destello(bombo, t, 0.4);
  }

  private moverGolpes(t: number): void {
    const cuenta = new Map<InstancedMesh, number>();
    const poner = (malla: InstancedMesh, m: Matrix4, color: Color) => {
      const i = cuenta.get(malla) ?? 0;
      if (i >= MAX_GOLPES) return;
      malla.setMatrixAt(i, m);
      malla.setColorAt(i, color);
      cuenta.set(malla, i + 1);
    };
    const m = new Matrix4();
    const derecho = new Quaternion();
    let letras = 0;
    const vertical = this.camera.aspect < 1;
    const caida =
      this.camara === 'arriba' ? ALTURA_ARRIBA : vertical ? ALTURA_VERTICAL : ALTURA_CAIDA;
    const conLetra = new Set<string>();
    for (let i = ultimo(this.golpes, t) + 1; i < this.golpes.length; i++) {
      const g = this.golpes[i]!;
      const falta = g.t - t;
      if (falta > VENTANA) break;
      const marca = this.marcas.get(g.pieza);
      if (!marca) continue;
      const x = marca.pieza;
      // Aparece de a poco arriba y cae derecho sobre su pieza, a velocidad constante.
      const nace = Math.min(1, (VENTANA - falta) / 0.25);
      const talla = nace * (0.72 + 0.4 * g.fuerza);
      const lugar = marca.punto.clone();
      lugar.y += 0.012 + (falta / VENTANA) * caida;
      const q = derecho.setFromEuler(x.tipo === 'bombo' ? new Euler() : giro(x));
      m.compose(lugar, q, new Vector3(talla, talla, talla));
      const barra = x.tipo === 'bombo' || x.tipo === 'pie';
      const forma = barra ? this.barras : g.abierto ? this.aros : this.fichas;
      if (x.tipo === 'pie') m.scale(new Vector3(0.35, 1, 1));
      poner(forma, m, marca.color);
      if (!barra) {
        m.compose(lugar, new Quaternion(), new Vector3(talla, 0.16 * nace, talla));
        poner(this.estelas, m, marca.color);
      }
      const letra = g.baqueta === 'R' || g.baqueta === 'L' ? g.baqueta : null;
      const s = this.letras[letras];
      if (letra && s && this.verBaquetas && falta < CERCA && !conLetra.has(g.pieza)) {
        // Solo el próximo golpe de cada pieza: en un hi-hat rápido se amontonarían.
        conLetra.add(g.pieza);
        s.material.map = this.letra(letra);
        s.material.opacity = Math.min(1, (CERCA - falta) / 0.2);
        s.position.copy(lugar).addScaledVector(normal(x), 0.02);
        s.visible = true;
        letras++;
      }
    }
    for (let i = letras; i < this.letras.length; i++) this.letras[i]!.visible = false;
    for (const malla of [this.fichas, this.aros, this.barras, this.estelas]) {
      malla.count = cuenta.get(malla) ?? 0;
      malla.instanceMatrix.needsUpdate = true;
      if (malla.instanceColor) malla.instanceColor.needsUpdate = true;
    }
  }

  /** Chispas de cada golpe: salen siempre igual (las decide el número del golpe, no el azar). */
  private moverChispas(t: number): void {
    const pos = this.chispas.geometry.getAttribute('position') as BufferAttribute;
    const col = this.chispas.geometry.getAttribute('color') as BufferAttribute;
    let n = 0;
    for (let i = ultimo(this.golpes, t); i >= 0 && n + CHISPAS <= MAX_CHISPAS; i--) {
      const g = this.golpes[i]!;
      const dt = t - g.t;
      if (dt > VIDA_CHISPA) break;
      const marca = this.marcas.get(g.pieza);
      if (!marca) continue;
      const hacia = normal(marca.pieza);
      for (let k = 0; k < CHISPAS; k++) {
        const a = azar(i * 31 + k) * Math.PI * 2;
        const lejos = (0.25 + 0.55 * azar(i * 17 + k * 7 + 3)) * (0.5 + 0.6 * g.fuerza);
        const sube = (0.5 + 0.8 * azar(i * 13 + k * 5 + 9)) * (0.6 + 0.5 * g.fuerza);
        pos.setXYZ(
          n,
          marca.punto.x + (Math.cos(a) * lejos + hacia.x * sube) * dt,
          marca.punto.y + 0.01 + hacia.y * sube * dt - 2.2 * dt * dt,
          marca.punto.z + (Math.sin(a) * lejos + hacia.z * sube) * dt,
        );
        const v = (1 - dt / VIDA_CHISPA) ** 1.5 * 1.4;
        col.setXYZ(n, marca.color.r * v, marca.color.g * v, marca.color.b * v);
        n++;
      }
    }
    this.chispas.geometry.setDrawRange(0, n);
    pos.needsUpdate = col.needsUpdate = true;
  }

  private moverBaquetas(t: number): void {
    for (const mano of ['R', 'L'] as const) {
      const g = this.baquetas[mano];
      g.visible = this.verBaquetas;
      if (!this.verBaquetas) continue;
      const hombro = this.hombros[mano];
      const lugar = (id: string): LugarGolpe => {
        const punto = this.marcas.get(id)!.punto.clone();
        // La punta (una bolita) se apoya sobre el parche, no dentro.
        punto.y += 0.008;
        // Las dos manos en el mismo parche: cada una de su lado.
        if (pieza3d(id)!.tipo === 'tambor') punto.x += mano === 'R' ? 0.03 : -0.03;
        return { punto, haciaMi: haciaLaMano(punto, hombro) };
      };
      const espera = new Vector3(mano === 'R' ? -0.16 : -0.38, 0.76, 0.3);
      const pose = moverBaqueta(this.manos[mano], t, lugar, {
        punto: espera,
        haciaMi: haciaLaMano(espera, hombro),
      });
      g.position.copy(pose.punta);
      g.quaternion.setFromUnitVectors(
        new Vector3(0, 1, 0),
        pose.mano.clone().sub(pose.punta).normalize(),
      );
    }
  }

  private colocarCamara(t: number): void {
    const c = CAMARAS[this.camara];
    const vertical = this.camera.aspect < 1;
    const media = Math.tan((this.camera.fov * Math.PI) / 360);
    const ancho = c.cabe[0] * (vertical ? 0.93 : 1);
    const lejos = Math.max(ancho / (media * this.camera.aspect), c.cabe[1] / media);
    const dir = new Vector3(...c.dir).normalize();
    const mira = new Vector3(...c.mira);
    // En vertical sobra alto: se sube la mirada para ver caer los golpes desde más arriba.
    if (vertical && this.camara !== 'arriba') mira.y += 0.42;
    const e = this.intro ? suave((t + this.antes) / INTRO) : 1;
    if (e < 1) {
      // Entra por el lado del público y da la vuelta al kit hasta quedar en su lugar.
      const fin = Math.atan2(dir.x, dir.z);
      const alto = Math.asin(dir.y);
      const a = fin + (1 - e) * (this.camara === 'publico' ? 1.1 : -2.5);
      const h = alto + (1 - e) * (0.22 - alto);
      dir.set(Math.sin(a) * Math.cos(h), Math.sin(h), Math.cos(a) * Math.cos(h));
      mira.lerp(new Vector3(0.02, 0.62, -0.1), 1 - e);
    }
    this.camera.position.copy(mira).addScaledVector(dir, lejos * (1 + 0.35 * (1 - e)));
    this.camera.lookAt(mira);
  }
}

function suave(k: number): number {
  const x = Math.max(0, Math.min(1, k));
  return x * x * (3 - 2 * x);
}

/** Número fijo entre 0 y 1 para una semilla. */
function azar(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/** Mancha redonda de luz, para los destellos y las chispas. */
function resplandor(): Texture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d')!;
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}
