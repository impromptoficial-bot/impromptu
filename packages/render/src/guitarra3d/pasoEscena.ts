import { HalfFloatType, ShaderMaterial, WebGLRenderTarget } from 'three';
import type { Camera, Scene, WebGLRenderer } from 'three';
import { FullScreenQuad, Pass } from 'three/examples/jsm/postprocessing/Pass.js';

const MUESTRAS = 4;

const VERTICE = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

// El reflejo exacto del sol en una clavija vale muchas veces el blanco y el brillo lo inflaba en una
// estrella que tapaba el clavijero: se recorta a lo que ya se ve como un destello.
const COPIA = /* glsl */ `
uniform sampler2D tDiffuse;
varying vec2 vUv;
void main() {
  gl_FragColor = min(texture2D(tDiffuse, vUv), vec4(2.2));
}`;

/**
 * Dibuja la escena suavizada (MSAA) y la entrega a los pasos que siguen ya resuelta. Pedirle el
 * suavizado al compositor entero también suaviza cada paso del brillo, que no lo necesita: en una
 * Intel HD 4600 eso duplicaba el costo del cuadro.
 */
export class PasoEscena extends Pass {
  private readonly lienzo: WebGLRenderTarget;
  private readonly copia: ShaderMaterial;
  private readonly cuadro: FullScreenQuad;

  constructor(
    private readonly escena: Scene,
    private readonly camara: Camera,
  ) {
    super();
    this.needsSwap = false;
    this.lienzo = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: MUESTRAS });
    this.copia = new ShaderMaterial({
      uniforms: { tDiffuse: { value: this.lienzo.texture } },
      vertexShader: VERTICE,
      fragmentShader: COPIA,
      depthTest: false,
      depthWrite: false,
    });
    this.cuadro = new FullScreenQuad(this.copia);
  }

  set suavizado(si: boolean) {
    const muestras = si ? MUESTRAS : 0;
    if (this.lienzo.samples === muestras) return;
    this.lienzo.samples = muestras;
    // Se vuelve a crear en la gráfica con la nueva cantidad de muestras.
    this.lienzo.dispose();
  }

  override setSize(ancho: number, alto: number): void {
    this.lienzo.setSize(ancho, alto);
  }

  override render(renderer: WebGLRenderer, _escribe: WebGLRenderTarget, lee: WebGLRenderTarget) {
    renderer.setRenderTarget(this.lienzo);
    renderer.clear();
    renderer.render(this.escena, this.camara);
    renderer.setRenderTarget(lee);
    this.cuadro.render(renderer);
  }

  override dispose(): void {
    this.lienzo.dispose();
    this.copia.dispose();
    this.cuadro.dispose();
  }
}
