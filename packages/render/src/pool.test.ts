import { Container } from 'pixi.js';
import { describe, expect, it } from 'vitest';
import type { NoteEvent } from '@impromptu/core';
import { Pool } from './pool';
import { indexNotes, notasAntes } from './scene';

describe('objetos reutilizables', () => {
  const usar = (pool: Pool<Container>, n: number) => {
    pool.begin();
    for (let i = 0; i < n; i++) pool.next().position.set(i, 0);
    pool.end();
  };

  it('un cambio pequeño de cantidad no esconde ni muestra nada: solo lo saca del cuadro', () => {
    const capa = new Container();
    const pool = new Pool(capa, () => new Container());
    usar(pool, 30);
    usar(pool, 20);
    expect(capa.children).toHaveLength(30);
    expect(capa.children.every((c) => c.visible)).toBe(true);
    expect(capa.children.filter((c) => c.x >= 0)).toHaveLength(20);
    usar(pool, 25);
    expect(capa.children.filter((c) => c.x >= 0)).toHaveLength(25);
  });

  it('lo que sobra de verdad sí se esconde', () => {
    const capa = new Container();
    const pool = new Pool(capa, () => new Container());
    usar(pool, 200);
    usar(pool, 0);
    expect(capa.children.some((c) => c.visible)).toBe(false);
  });
});

describe('cuántas notas empezaron justo antes', () => {
  it('cuenta la propia nota y las de la ventana, no las de después', () => {
    const notes = [0, 0.4, 0.8, 1, 1.2].map(
      (start, i) => ({ id: `${i}`, pitch: 60 + i, start, end: start + 0.1 }) as NoteEvent,
    );
    const index = indexNotes([{ id: 'a', instrument: 'piano', name: '', notes, pedals: [] }]);
    expect(notasAntes(index, 1, 0.5)).toBe(2);
    expect(notasAntes(index, 0, 0.5)).toBe(1);
  });
});
