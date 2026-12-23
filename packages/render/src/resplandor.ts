import { BlurFilter, Container, Matrix, RenderTexture, Sprite } from 'pixi.js';
import type { Renderer } from 'pixi.js';

/** A qué fracción del cuadro se difumina: cerca (halo de la nota) y lejos (luz en el aire). */
const CERCA = 4;
const LEJOS = 12;

interface Paso {
  difuso: RenderTexture;
  origen: Sprite;
  salida: Sprite;
}

/**
 * Resplandor de verdad (como SeeMusic y Rousseau): lo que da luz se vuelve a dibujar pequeño, se
 * difumina y se suma encima. Difuminar el cuadro entero trababa el piano (pedido 66); a un cuarto y
 * a un doceavo de tamaño cuesta muy poco, y al ampliarlo se ve igual de suave.
 */
export class Resplandor {
  /** Va encima de las notas y del teclado, sumando luz. */
  readonly capa = new Container();
  private pasos: Paso[] = [];
  /** Lo que da luz, dibujado pequeño y todavía nítido. */
  private nitido: RenderTexture | null = null;
  private ancho = 0;
  private alto = 0;
  private readonly matriz = new Matrix().scale(1 / CERCA, 1 / CERCA);

  private preparar(ancho: number, alto: number): void {
    if (ancho === this.ancho && alto === this.alto) return;
    this.soltar();
    this.ancho = ancho;
    this.alto = alto;
    const crear = (div: number) =>
      RenderTexture.create({
        width: Math.max(1, Math.ceil(ancho / div)),
        height: Math.max(1, Math.ceil(alto / div)),
        resolution: 1,
      });
    let fuente = (this.nitido = crear(CERCA));
    let divFuente = CERCA;
    this.pasos = [CERCA, LEJOS].map((div) => {
      const difuso = crear(div);
      // El lejano sale del cercano ya difuminado: las notas se dibujan una sola vez más.
      const origen = new Sprite(fuente);
      origen.scale.set(divFuente / div);
      origen.filters = [new BlurFilter({ strength: 5, quality: 2, kernelSize: 9, resolution: 1 })];
      const salida = new Sprite(difuso);
      salida.blendMode = 'add';
      salida.scale.set(div);
      this.capa.addChild(salida);
      fuente = difuso;
      divFuente = div;
      return { difuso, origen, salida };
    });
  }

  /** `fuerza`: 0 a 2. `luces`: las capas que alumbran. */
  dibujar(
    renderer: Renderer,
    luces: readonly Container[],
    fuerza: number,
    ancho: number,
    alto: number,
  ): void {
    this.capa.visible = fuerza > 0;
    if (fuerza <= 0) return;
    this.preparar(ancho, alto);
    const target = this.nitido!;
    luces.forEach((container, i) =>
      renderer.render({
        container,
        target,
        transform: this.matriz,
        clear: i === 0,
        clearColor: [0, 0, 0, 0],
      }),
    );
    this.pasos.forEach((p, i) => {
      renderer.render({
        container: p.origen,
        target: p.difuso,
        clear: true,
        clearColor: [0, 0, 0, 0],
      });
      p.salida.alpha = Math.min(1, fuerza * (i === 0 ? 0.85 : 0.8));
    });
  }

  soltar(): void {
    for (const p of this.pasos) {
      p.origen.destroy();
      p.salida.destroy();
      p.difuso.destroy(true);
    }
    this.nitido?.destroy(true);
    this.nitido = null;
    this.pasos = [];
    this.ancho = this.alto = 0;
  }
}
