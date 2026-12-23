import type { Container, Graphics } from 'pixi.js';

/**
 * Borra un dibujo solo si tiene algo: tocar cualquier `Graphics`, aunque ya esté vacío, obliga a
 * PixiJS a rearmar su grupo entero (con 2.000 notas, casi la mitad del cuadro).
 */
export function limpiar(g: Graphics): void {
  if (g.context.instructions.length > 0) g.clear();
}

/** Los que sobran se esconden de a tantos. */
const TANDA = 32;

/** Grupo de objetos reutilizables: nada se crea ni se destruye por cuadro (BUGS B-013). */
export class Pool<T extends Container> {
  private items: T[] = [];
  private used = 0;
  constructor(
    private readonly parent: Container,
    private readonly make: () => T,
  ) {}
  begin() {
    this.used = 0;
  }
  next(): T {
    let item = this.items[this.used];
    if (!item) {
      item = this.make();
      this.items.push(item);
      this.parent.addChild(item);
    }
    if (!item.visible) item.visible = true;
    this.used++;
    return item;
  }
  /**
   * Esconder o mostrar uno solo obliga a PixiJS a rearmar toda la escena. Los pocos que sobran en la
   * tanda se quedan fuera del cuadro (quien los pide siempre les pone posición) y el resto se esconde.
   */
  end() {
    const hasta = Math.ceil(this.used / TANDA) * TANDA;
    for (let i = this.used; i < this.items.length; i++) {
      const item = this.items[i]!;
      if (i < hasta) item.position.set(-1e5, -1e5);
      if (item.visible !== i < hasta) item.visible = i < hasta;
    }
  }
}
