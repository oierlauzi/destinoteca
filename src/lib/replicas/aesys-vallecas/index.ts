import { aesysLogo } from './aesys-logo';
import { hash01 } from '../../hardware/defects';
import { h, toDocument, toDom, type VNode } from '../../hardware/svg';
import { helveticaWidth } from '../../hardware/fonts/helvetica';
import { boardTime, minutesUntil, portionsOf, text, type View } from '../../model';
import type { Values } from '../../params';
import type { ReplicaImpl } from '../types';
import { lineColors } from '../cercanias-civia-interior/colors';
const str = (v: unknown): string => typeof v === 'string' ? v : '';
export const blank = (): Values => ({ line: '', destination: '', minutes: '', stops: '' });
export function present(view: View): Values {
  const service = view.services[0];
  if (!service) return blank();
  const portions = portionsOf(service).filter(p => p.status !== 'cancelled');
  const at = boardTime(service, { events: 'departures', sortBy: 'expected' });
  return { line: service.line?.name ?? '',
    destination: portions.map(p => p.headsign ? text(p.headsign) : p.destination?.name ?? '').filter(Boolean).join(' / '),
    minutes: at === undefined ? '' : String(minutesUntil(at, view.now)),
    stops: [...new Set(portions.flatMap(p => p.callsAfter ?? []).filter(c => c.status !== 'skipped' && c.status !== 'cancelled').map(c => c.place.name))].join(', '),
  };
}
export function truncate(value: string, width = 410): string {
  if (helveticaWidth(value, 38, true) * 1.18 <= width) return value;
  const chars = Array.from(value);
  while (chars.length && helveticaWidth(chars.join('') + '...', 38, true) * 1.18 > width) chars.pop();
  return chars.join('') + '...';
}
function label(value: string, x: number, y: number, size: number, maxWidth?: number, fill = '#f5eee9', scale = 1): VNode {
  const width = Math.min(helveticaWidth(value, size, true) * scale, maxWidth ?? Infinity);
  return h('text', { x, y, fill, 'font-family': 'Helvetica, Arial, Liberation Sans, sans-serif', 'font-size': size,
    'font-weight': 700, 'font-kerning': 'none', ...(value ? { textLength: width, lengthAdjust: 'spacingAndGlyphs' } : {}) }, [value]);
}
/** Illustrative LED failures, fixed to the screen rather than the scrolling text. */
export function defects(options: Values): VNode[] {
  const amount = (key: string) => typeof options[key] === 'number' && Number.isFinite(options[key])
    ? Math.max(0, Math.min(20, options[key] as number)) / 100 : 0;
  const on = amount('deadOn');
  const off = amount('deadOff');
  const count = (key: string) => typeof options[key] === 'number' && Number.isFinite(options[key])
    ? Math.floor(Math.max(0, Math.min(10, options[key] as number))) : 0;
  const rows = count('deadRows');
  const columns = count('deadColumns');
  if (!on && !off && !rows && !columns) return [];
  const seed = typeof options.deadSeed === 'number' ? options.deadSeed >>> 0 : 1;
  let dark = '';
  let lit = '';
  for (let y = 0; y < 73; y++) for (let x = 0; x < 365; x++) {
    const value = hash01(seed, x, y, 0);
    const pixel = `M${x * 2} ${y * 2}h2v2h-2Z`;
    if (value < off) dark += pixel;
    else if (value < off + on) lit += pixel;
  }
  // Select distinct lines in stable seeded order; increasing the count retains existing failures.
  const positions = (size: number, take: number, axis: number) => Array.from({ length: size }, (_, i) => i)
    .sort((a, b) => hash01(seed, a, axis, 1) - hash01(seed, b, axis, 1) || a - b).slice(0, take);
  const lines = [
    ...positions(73, rows, 0).map(y => h('rect', { 'data-dead-row': y, x: 0, y: y * 2, width: 730, height: 2, fill: '#050706' })),
    ...positions(365, columns, 1).map(x => h('rect', { 'data-dead-column': x, x: x * 2, y: 0, width: 2, height: 146, fill: '#050706' })),
  ];
  return [h('g', { 'data-defects': '', 'pointer-events': 'none' }, [
    h('path', { d: dark, fill: '#050706' }), h('path', { d: lit, fill: '#f5eee9' }),
    ...lines,
  ])];
}
/** Proportions from the contributor's photograph, not measured physical sizes. */
export function drawing(frame: Values, options: Values = {}): VNode {
  const line = str(frame.line);
  const colors = lineColors(line);
  return h('svg', { viewBox: '0 0 800 236', role: 'img', 'aria-label': 'Teleindicador de andén de Vallecas' }, [
    h('title', {}, ['Teleindicador de andén de Vallecas']),
    h('defs', {}, [h('pattern', { id: 'vallecas-led-grid', width: 2, height: 2, patternUnits: 'userSpaceOnUse' }, [
      h('path', { d: 'M0 0 H2 M0 0 V2', stroke: '#000', 'stroke-width': 0.6, opacity: 0.5 }),
    ])]),
    h('path', { d: 'M2 218 H798 L786 234 H14 Z', fill: '#b8bab6' }),
    h('rect', { x: 2, y: 2, width: 796, height: 220, rx: 2, fill: '#111412' }),
    h('rect', { x: 31, y: 33, width: 738, height: 153, fill: '#050706', stroke: '#252624', 'stroke-width': 5 }),
    h('svg', { x: 35, y: 36, width: 730, height: 146, viewBox: '0 0 730 146', overflow: 'hidden' }, [
      h('rect', { width: 94, height: 91, fill: line ? colors.background : '#050706' }),
      label(line, 7, 61, 38, 80, colors.foreground),
      label(truncate(str(frame.destination)), 104, 60, 38, 410, '#f5eee9', 1.18),
      h('path', { d: 'M94 91 H719 M526 0 V91', stroke: '#e93c40', 'stroke-width': 1.4, fill: 'none' }),
      label(str(frame.minutes), 552, 60, 44, 80),
      label(str(frame.minutes) ? 'min.' : '', 641, 63, 26, 72),
      h('svg', { y: 98, width: 730, height: 45, viewBox: '0 0 730 45', overflow: 'hidden' }, [
        h('g', { 'data-stops': '' }, [label(str(frame.stops), 0, 31, 30)]),
      ]),
      ...defects(options),
      h('rect', { width: 730, height: 146, fill: 'url(#vallecas-led-grid)', 'pointer-events': 'none' }),
    ]),
    aesysLogo(),
  ]);
}
export const renderToString = (frame: Values, options: Values = {}): string => toDocument(drawing(frame, options));
const impl: ReplicaImpl = {
  present, blank, renderToString,
  mount(host, initialOptions, { ticker }) {
    let options = initialOptions;
    let frame: Values = blank();
    let element = toDom(drawing(frame, options), host.ownerDocument);
    host.replaceChildren(element);
    let start: number | undefined;
    let last = 0;
    const unsubscribe = ticker.subscribe(now => {
      last = now;
      if (start === undefined) start = now;
      const width = helveticaWidth(str(frame.stops), 30, true);
      if (!width) return;
      // A repeated right-to-left pass; speed is illustrative, not timed from the still photograph.
      const x = 730 - ((now - start) * 0.055 % (730 + width + 60));
      element.querySelector('[data-stops]')?.setAttribute('transform', `translate(${x} 0)`);
    });
    return {
      setFrame(value) {
        const changed = value.stops !== frame.stops;
        if (changed) start = last;
        frame = value;
        const transform = element.querySelector('[data-stops]')?.getAttribute('transform');
        const next = toDom(drawing(frame, options), host.ownerDocument);
        if (changed) next.querySelector('[data-stops]')?.setAttribute('transform', 'translate(730 0)');
        else if (transform) next.querySelector('[data-stops]')?.setAttribute('transform', transform);
        element.replaceWith(next); element = next;
      },
      setOptions(value) {
        options = value;
        const transform = element.querySelector('[data-stops]')?.getAttribute('transform');
        const next = toDom(drawing(frame, options), host.ownerDocument);
        if (transform) next.querySelector('[data-stops]')?.setAttribute('transform', transform);
        element.replaceWith(next); element = next;
      },
      destroy() { unsubscribe(); element.remove(); },
    };
  },
};
export default impl;
