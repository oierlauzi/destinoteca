// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { ManualTicker } from '../src/lib/player/ticker';
import { ADIF_PILLS } from '../src/lib/replicas/solari-renfe/adif-pills';
import type { SolariFrame, SolariOptions } from '../src/lib/replicas/solari-renfe/def';
import { FLAP, layout } from '../src/lib/replicas/solari-renfe/geometry';
import { mount } from '../src/lib/replicas/solari-renfe/render';

const OPTIONS: SolariOptions = { drum: 'rotulado', flaps: [], fallback: 'rotulada', animate: true, speed: 10 };
const empty = (): SolariFrame => ({ rows: Array.from({ length: 8 }, () => ({})) });

/** The rows whose flaps have a leaf falling over the hinge right now, top first. */
function turning(host: Element): number[] {
  const l = layout('largo', 8);
  const rows = new Set<number>();
  for (const leaf of host.querySelectorAll('g')) {
    if (leaf.getAttribute('display') === 'none') continue;
    const y = Number(leaf.querySelector('svg')?.getAttribute('y'));
    const row = Array.from({ length: l.rows }, (_, r) => r).find((r) => y >= l.rowY(r) && y < l.rowY(r) + FLAP.height);
    if (row !== undefined) rows.add(row);
  }
  return [...rows].sort((a, b) => a - b);
}

describe('a running Solari board', () => {
  it('changes its rows one after another, from the top down', () => {
    const host = document.createElement('div');
    const ticker = new ManualTicker();
    const board = mount('largo', host, OPTIONS, { ticker }, ADIF_PILLS);
    board.setFrame(empty());
    const next = empty();
    next.rows[1] = { d: 'B', v: '2' };
    next.rows[4] = { d: 'C' };
    board.setFrame(next);
    // One flap falls every 100 ms: row 2 (index 1) needs 2 cards, row 5 (index 4) needs 3.
    const seen: number[][] = [];
    for (let t = 0; t < 12; t++) {
      ticker.advance(50);
      seen.push(turning(host));
    }
    const order = seen.filter((rows) => rows.length).map((rows) => rows.join());
    expect(new Set(order)).toEqual(new Set(['1', '4']));
    expect(order.indexOf('4')).toBeGreaterThan(order.lastIndexOf('1'));
    board.destroy();
  });
});
