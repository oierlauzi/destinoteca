// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { defaults, type Values } from '../src/lib/params';
import { ManualTicker } from '../src/lib/player/ticker';
import { drawsLight } from '../src/lib/replicas/light';
import { getReplica } from '../src/lib/replicas/registry';
import type { ReplicaImpl } from '../src/lib/replicas/types';

/** The PAGE Ibérica signs with a fluorescent tube under each flip-dot line, and how many lines they have. */
const WITH_TUBES = {
  'page-iberica-anden-electromagnetico': 1,
  'page-iberica-anden-sin-led': 1,
  'page-iberica-anden-dos-vias': 2,
  'page-iberica-vestibulo-2-lineas': 2,
  'page-iberica-vestibulo-4-lineas': 4,
} as const;

/** Those lit by LEDs, with no tube to light. */
const WITHOUT_TUBES = ['page-iberica-anden-continuo', 'page-iberica-acceso-atocha', 'page-iberica-anden-atocha', 'page-iberica-pasarela-atocha'];

const load = async (id: string) => {
  const def = getReplica(id)!;
  const impl = (await def.load()) as ReplicaImpl;
  return { def, impl, options: defaults(def.options), frame: defaults(def.frame!) };
};

const count = (text: string, part: string): number => text.split(part).length - 1;

describe('the glow of the PAGE Ibérica signs’ fluorescent tubes', () => {
  it('is offered by the signs that have tubes, under the shared key, off by default', () => {
    for (const id of Object.keys(WITH_TUBES)) {
      const def = getReplica(id)!;
      expect(drawsLight(def), id).toBe(true);
      expect(defaults(def.options).light, id).toBe(false);
    }
    for (const id of WITHOUT_TUBES) expect(drawsLight(getReplica(id)!), id).toBe(false);
  });

  it('is drawn over every line, only when asked for', async () => {
    for (const [id, lines] of Object.entries(WITH_TUBES)) {
      const { impl, options, frame } = await load(id);
      const dark = impl.renderToString(frame, options);
      const lit = impl.renderToString(frame, { ...options, light: true });
      expect(dark, id).not.toContain('pageib-lamp');
      expect(count(lit, 'url(#pageib-lamp-wash)'), id).toBe(lines);
      expect(count(lit, 'url(#pageib-lamp-left)'), id).toBe(lines);
      // It spreads across the inner panel, never onto the bezel.
      expect(count(lit, 'clip-path="url(#pageib-lamp-panel)"'), id).toBe(1);
      // The glow goes over the flaps, after everything else.
      expect(lit.lastIndexOf('pageib-lamp-wash'), id).toBeGreaterThan(lit.lastIndexOf('<polygon'));
    }
  });

  it('switches on and off in a mounted sign', async () => {
    const { impl, options, frame } = await load('page-iberica-anden-electromagnetico');
    const host = document.createElement('div');
    const mounted = impl.mount(host, options, { ticker: new ManualTicker() });
    mounted.setFrame(frame);
    const glow = (): HTMLElement => host.querySelector<SVGElement>('[clip-path^="url(#pageib-lamp"]')!.parentElement!;
    expect(glow().style.display).toBe('none');
    mounted.setOptions({ ...options, light: true } as Values);
    expect(glow().style.display).toBe('');
    mounted.setOptions({ ...options, light: false } as Values);
    expect(glow().style.display).toBe('none');
    mounted.destroy();
  });
});
