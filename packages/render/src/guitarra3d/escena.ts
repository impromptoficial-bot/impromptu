import type { NoteEvent, Take } from '@impromptu/core';
import {
  ACESFilmicToneMapping,
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  FogExp2,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PointLight,
  RingGeometry,
  Scene,
  Shape,
  SRGBColorSpace,
  Sprite,
  SpriteMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { COLOR_CUERDA } from '../instrumentos';
import { ESCALA, MARCAS, TRASTES, anchoEn, cuerdaZ, posicionNota, trasteX } from './geometria';

/**
 * Vista 3D de guitarra y bajo (pedido 63, como Whammy con cámara y modelo propios): la guitarra
 * vista desde una cámara a elegir, las notas cayendo hasta su traste y cuerda, y la cuerda que
 * suena encendida en neón. Mientras llegan los modelos reales (P25), la guitarra es provisional,
 * armada por código.
 */
export type CamaraGuitarra = 'baja' | 'frente' | 'arriba';

export interface OpcionesGuitarra3D {
  width: number;
  height: number;
  resolution?: number;
}

/** Segundos que se ve una nota antes de llegar. */
const VENTANA = 2.2;
/** Altura (m) desde la que cae una nota al comienzo de la ventana. */
const ALTURA_CAIDA = 0.32;
const MAX_NOTAS = 96;

interface NotaVisible {
  disco: Mesh<CylinderGeometry, MeshStandardMaterial>;
  numero: Sprite;
  estela: Mesh<BoxGeometry, MeshBasicMaterial>;
  anillo: Mesh<RingGeometry, MeshBasicMaterial>;
}

interface NotaCuerda {
  start: number;
  end: number;
  cuerda: number;
  traste: number;
}

export class Guitarra3D {
  readonly canvas: HTMLCanvasElement;
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(38, 16 / 9, 0.01, 20);
  private readonly composer: EffectComposer;
  private readonly bloom: UnrealBloomPass;
  private readonly guitarra = new Group();
  private cuerdas: Mesh<CylinderGeometry, MeshStandardMaterial>[] = [];
  private numCuerdas = 6;
  private notas: NotaCuerda[] = [];
  private readonly visibles: NotaVisible[] = [];
  private readonly texturasNumero = new Map<number, CanvasTexture>();
  private camara: CamaraGuitarra = 'baja';
  private foco = 0.25;

  private constructor(opts: OpcionesGuitarra3D) {
    this.renderer = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(opts.resolution ?? Math.min(1.5, globalThis.devicePixelRatio || 1));
    this.renderer.setSize(opts.width, opts.height, false);
    this.renderer.outputColorSpace = SRGBColorSpace;
    this.renderer.toneMapping = ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.canvas = this.renderer.domElement;

    this.scene.background = new Color(0x0d0718);
    this.scene.fog = new FogExp2(0x0d0718, 0.55);
    this.scene.add(new AmbientLight(0x7a6cff, 0.35));
    const sol = new DirectionalLight(0xfff1dd, 1.3);
    sol.position.set(0.6, 1.2, 0.8);
    this.scene.add(sol);
    const neon = new PointLight(0xff4fd8, 0.02, 1.2);
    neon.position.set(0.25, 0.18, -0.2);
    this.scene.add(neon);
    const cian = new PointLight(0x2ee6ff, 0.015, 1.2);
    cian.position.set(0.1, 0.15, 0.25);
    this.scene.add(cian);

    this.scene.add(this.guitarra);
    this.construirProvisional();

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new Vector2(opts.width, opts.height), 0.55, 0.35, 0.82);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    this.resize(opts.width, opts.height);
  }

  static async create(opts: OpcionesGuitarra3D): Promise<Guitarra3D> {
    return new Guitarra3D(opts);
  }

  /** Las notas con cuerda y traste de la toma (guitarra o bajo). */
  setTake(take: Take | null): void {
    const bajo = take?.tracks.some((t) => t.instrument === 'bass') ?? false;
    const cuerdas = bajo ? 4 : 6;
    if (cuerdas !== this.numCuerdas) {
      this.numCuerdas = cuerdas;
      this.construirProvisional();
    }
    const lista: NotaCuerda[] = [];
    for (const t of take?.tracks ?? []) {
      for (const n of t.notes as NoteEvent[]) {
        if (n.string === undefined || n.fret === undefined) continue;
        lista.push({ start: n.start, end: n.end, cuerda: n.string, traste: n.fret });
      }
    }
    this.notas = lista.sort((a, b) => a.start - b.start);
  }

  setCamara(c: CamaraGuitarra): void {
    this.camara = c;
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
    this.actualizarNotas(t);
    this.colocarCamara();
    this.composer.render();
  }

  destroy(): void {
    this.composer.dispose();
    this.renderer.dispose();
    for (const tex of this.texturasNumero.values()) tex.dispose();
  }

  // ---------------------------------------------------------------- guitarra provisional

  /** Mástil, trastes, marcas, cuerdas y un cuerpo sencillo, con las medidas de una de verdad. */
  private construirProvisional(): void {
    this.guitarra.clear();
    const fin = trasteX(TRASTES) + 0.01;
    const madera = new MeshStandardMaterial({ color: 0x8a5a36, roughness: 0.55 });
    const diapason = new Mesh(new BoxGeometry(fin + 0.012, 0.006, ANCHO_MEDIO), madera);
    diapason.position.set(fin / 2 - 0.006, -0.003, 0);
    this.guitarra.add(diapason);
    // El mástil se ensancha hacia el cuerpo: dos tapas laterales en ángulo lo simulan.
    const brillo = (color: number) =>
      new MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.9 });
    for (const lado of [1, -1] as const) {
      const borde = new Mesh(
        new BoxGeometry(fin, 0.004, 0.0018),
        brillo(lado > 0 ? 0x2ee6ff : 0xff4fd8),
      );
      borde.position.set(fin / 2, -0.002, (lado * anchoEn(fin / 2)) / 2);
      borde.rotation.y = -lado * Math.atan((ANCHO_FINAL_MITAD - ANCHO_CEJUELA_MITAD) / fin);
      this.guitarra.add(borde);
    }
    const metal = new MeshStandardMaterial({ color: 0xdedad2, metalness: 0.9, roughness: 0.25 });
    for (let f = 0; f <= TRASTES; f++) {
      const x = trasteX(f);
      const ancho = anchoEn(x);
      const alambre = new Mesh(
        new BoxGeometry(f === 0 ? 0.005 : 0.0024, 0.003, ancho),
        f === 0 ? new MeshStandardMaterial({ color: 0xf2ead8 }) : metal,
      );
      alambre.position.set(x, 0.0012, 0);
      this.guitarra.add(alambre);
    }
    const punto = new MeshStandardMaterial({ color: 0x1a1410, roughness: 0.4 });
    for (const f of MARCAS) {
      const x = (trasteX(f - 1) + trasteX(f)) / 2;
      const zs = f === 12 ? [anchoEn(x) * 0.22, -anchoEn(x) * 0.22] : [0];
      for (const z of zs) {
        const marca = new Mesh(new CylinderGeometry(0.0032, 0.0032, 0.001, 20), punto);
        marca.position.set(x, 0.0002, z);
        this.guitarra.add(marca);
      }
    }
    // Clavijero y cuerpo (provisionales hasta tener los modelos reales).
    const clavijero = new Mesh(new BoxGeometry(0.17, 0.012, 0.075), madera);
    clavijero.position.set(-0.095, -0.006, 0.004);
    this.guitarra.add(clavijero);
    const cuerpo = new Mesh(
      new ExtrudeGeometry(formaCuerpo(), {
        depth: 0.04,
        bevelEnabled: true,
        bevelSize: 0.006,
        bevelThickness: 0.006,
        bevelSegments: 4,
        curveSegments: 32,
      }),
      new MeshPhysicalMaterial({
        color: 0xb3123c,
        roughness: 0.25,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
      }),
    );
    cuerpo.rotation.x = Math.PI / 2;
    cuerpo.position.set(trasteX(16), -0.008, 0);
    this.guitarra.add(cuerpo);

    // Cuerdas: de la cejuela al puente, más gruesas las graves.
    this.cuerdas = [];
    for (let s = 1; s <= this.numCuerdas; s++) {
      const grosor = 0.00045 + s * 0.00012 * (this.numCuerdas === 4 ? 1.6 : 1);
      const color = new Color(COLOR_CUERDA[s - 1] ?? '#ffffff');
      const geo = new CylinderGeometry(grosor, grosor, ESCALA, 8, 32);
      geo.rotateZ(Math.PI / 2);
      const mat = new MeshStandardMaterial({
        color: 0xd8d4cc,
        metalness: 0.85,
        roughness: 0.3,
        emissive: color,
        emissiveIntensity: 0,
      });
      const cuerda = new Mesh(geo, mat);
      // Sigue el ancho del diapasón: se abre hacia el puente.
      const z0 = cuerdaZ(s, this.numCuerdas, 0);
      const z1 = cuerdaZ(s, this.numCuerdas, ESCALA);
      cuerda.position.set(ESCALA / 2, 0.004, (z0 + z1) / 2);
      cuerda.rotation.y = -Math.atan2(z1 - z0, ESCALA);
      this.guitarra.add(cuerda);
      this.cuerdas.push(cuerda);
    }
  }

  // ---------------------------------------------------------------- notas

  private actualizarNotas(t: number): void {
    // Primera nota que todavía puede verse (búsqueda binaria por inicio).
    let lo = 0;
    let hi = this.notas.length;
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (this.notas[m]!.end < t - 0.6) lo = m + 1;
      else hi = m;
    }
    const sonando = new Set<number>();
    let usadas = 0;
    let suma = 0;
    let cuantas = 0;
    for (let i = Math.max(0, lo - 40); i < this.notas.length && usadas < MAX_NOTAS; i++) {
      const n = this.notas[i]!;
      if (n.start > t + VENTANA) break;
      if (n.end < t - 0.3) continue;
      const p = posicionNota(n.cuerda, n.traste, this.numCuerdas);
      const v = this.nota(usadas++);
      const color = new Color(COLOR_CUERDA[n.cuerda - 1] ?? '#ffffff');
      const falta = n.start - t;
      if (falta > 0) {
        // Cae hasta su traste: más cerca, más rápido no; constante y legible.
        const y = 0.006 + (falta / VENTANA) * ALTURA_CAIDA;
        v.disco.position.set(p.x, y, p.z);
        v.disco.material.color.copy(color);
        v.disco.material.emissive.copy(color);
        v.disco.material.emissiveIntensity = 0.6;
        v.disco.visible = true;
        v.numero.position.set(p.x, y + 0.012, p.z);
        v.numero.material.map = this.texturaNumero(n.traste);
        v.numero.visible = true;
        // Estela de luz hacia arriba.
        const largo = Math.min(0.035, ALTURA_CAIDA - (y - 0.006));
        v.estela.scale.set(1, Math.max(0.001, largo) / 0.1, 1);
        v.estela.position.set(p.x, y + largo / 2, p.z);
        v.estela.material.color.copy(color);
        v.estela.material.opacity = 0.22;
        v.estela.visible = largo > 0.005;
        // Anillo en el traste que se cierra cuando la nota está por llegar.
        const k = 1 - Math.min(1, falta / 0.8);
        v.anillo.visible = k > 0;
        v.anillo.position.set(p.x, 0.0035, p.z);
        v.anillo.scale.setScalar(2.4 - 1.4 * k);
        v.anillo.material.color.copy(color);
        v.anillo.material.opacity = 0.9 * k;
      } else {
        // Sonando: la nota queda encendida sobre el traste y la cuerda se prende.
        const vive = n.end > t;
        if (vive) sonando.add(n.cuerda);
        const apaga = vive ? 1 : Math.max(0, 1 - (t - n.end) / 0.3);
        v.disco.position.set(p.x, 0.006, p.z);
        v.disco.material.color.copy(color);
        v.disco.material.emissive.copy(color);
        v.disco.material.emissiveIntensity = 2.2 * apaga;
        v.disco.visible = apaga > 0;
        v.numero.position.set(p.x, 0.018, p.z);
        v.numero.material.map = this.texturaNumero(n.traste);
        v.numero.visible = apaga > 0;
        v.estela.visible = false;
        const onda = Math.min(1, (t - n.start) / 0.35);
        v.anillo.visible = onda < 1;
        v.anillo.position.set(p.x, 0.0035, p.z);
        v.anillo.scale.setScalar(1 + onda * 2.5);
        v.anillo.material.color.copy(color);
        v.anillo.material.opacity = 0.9 * (1 - onda);
      }
      if (falta < 1.5) {
        suma += p.x;
        cuantas++;
      }
    }
    for (let i = usadas; i < this.visibles.length; i++) {
      const v = this.visibles[i]!;
      v.disco.visible = v.numero.visible = v.estela.visible = v.anillo.visible = false;
    }
    // Las cuerdas que suenan se encienden y tiemblan.
    this.cuerdas.forEach((c, i) => {
      const prendida = sonando.has(i + 1);
      c.material.emissiveIntensity = prendida ? 3 : 0;
      const temblor = prendida ? Math.sin(t * 90 + i) * 0.0006 : 0;
      c.position.y = 0.004 + temblor;
    });
    // La cámara sigue la zona del mástil donde se está tocando.
    if (cuantas > 0) this.foco += (suma / cuantas - this.foco) * 0.04;
  }

  private nota(i: number): NotaVisible {
    let v = this.visibles[i];
    if (!v) {
      const disco = new Mesh(
        new CylinderGeometry(0.0065, 0.0065, 0.003, 28),
        new MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, roughness: 0.3 }),
      );
      const numero = new Sprite(new SpriteMaterial({ depthTest: false, transparent: true }));
      numero.scale.set(0.012, 0.012, 1);
      const estela = new Mesh(
        new BoxGeometry(0.0022, 0.1, 0.0022),
        new MeshBasicMaterial({ transparent: true, depthWrite: false }),
      );
      const anillo = new Mesh(
        new RingGeometry(0.0072, 0.0092, 40),
        new MeshBasicMaterial({ transparent: true, depthWrite: false, side: 2 }),
      );
      anillo.rotation.x = -Math.PI / 2;
      this.scene.add(disco, numero, estela, anillo);
      v = { disco, numero, estela, anillo };
      this.visibles.push(v);
    }
    return v;
  }

  /** Número del traste en un círculo claro (se dibuja una vez por número). */
  private texturaNumero(traste: number): CanvasTexture {
    let tex = this.texturasNumero.get(traste);
    if (!tex) {
      const c = document.createElement('canvas');
      c.width = c.height = 64;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = 'rgba(12,8,20,0.85)';
      ctx.beginPath();
      ctx.arc(32, 32, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = `600 ${traste > 9 ? 26 : 32}px Archivo, system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(traste), 32, 34);
      tex = new CanvasTexture(c);
      tex.colorSpace = SRGBColorSpace;
      this.texturasNumero.set(traste, tex);
    }
    return tex;
  }

  // ---------------------------------------------------------------- cámara

  private colocarCamara(): void {
    const f = this.foco;
    const mira = new Vector3(f, 0, 0);
    if (this.camara === 'baja') {
      // Como Whammy: baja, del lado del cuerpo, mirando hacia el clavijero; el mástil en diagonal.
      this.camera.position.set(f + 0.24, 0.07, 0.16);
      mira.set(f - 0.1, 0.0, -0.01);
    } else if (this.camara === 'frente') {
      this.camera.position.set(f + 0.02, 0.2, 0.22);
    } else {
      this.camera.position.set(f, 0.42, 0.0001);
    }
    this.camera.lookAt(mira);
  }
}

const ANCHO_MEDIO = (0.043 + 0.057) / 2;
const ANCHO_CEJUELA_MITAD = 0.043 / 2;
const ANCHO_FINAL_MITAD = 0.057 / 2;

/** Silueta provisional de cuerpo de doble corte (genérica, sin forma de marca). */
function formaCuerpo(): Shape {
  const s = new Shape();
  s.moveTo(0, -0.05);
  s.bezierCurveTo(0.04, -0.08, 0.1, -0.13, 0.2, -0.17);
  s.bezierCurveTo(0.3, -0.2, 0.42, -0.16, 0.44, -0.06);
  s.bezierCurveTo(0.46, 0.03, 0.42, 0.13, 0.33, 0.17);
  s.bezierCurveTo(0.25, 0.2, 0.17, 0.17, 0.12, 0.1);
  s.bezierCurveTo(0.08, 0.06, 0.04, 0.08, 0, 0.05);
  s.closePath();
  return s;
}
