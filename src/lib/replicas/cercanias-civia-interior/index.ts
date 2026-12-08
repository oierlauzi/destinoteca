import { lineColors } from './colors';
import { metro } from './metro';
import { h, toDocument, toDom, type VNode } from '../../hardware/svg';
import { clockTime, text, type View } from '../../model';
import type { Values } from '../../params';
import { cercaniasRoundel } from '../page-iberica-electromagneticos/parts';
import type { ReplicaImpl } from '../types';

const str = (v: unknown): string => typeof v === 'string' ? v : '';
const upper = (v: unknown): string => str(v).toLocaleUpperCase('es');

export function blank(view: View): Values {
  return { ...(view.weather ? { temperature: typeof view.weather.temperatureC === 'number' ? `${Math.round(view.weather.temperatureC)}°C` : '—°C' } : {}), line: '', destination: '', time: clockTime(view.now, view.timeZone), stop1: '', stop2: '', stop3: '', stop4: '' };
}

/** Station feeds supply a route preview, not the position of a moving vehicle. */
export function present(view: View): Values {
  const frame = blank(view);
  const service = view.services[0];
  if (!service) return frame;
  frame.line = service.line?.name ?? '';
  frame.destination = service.headsign ? text(service.headsign) : service.destination?.name ?? '';
  const stops = service.callsAfter?.filter(call => call.status !== 'skipped' && call.status !== 'cancelled') ?? [];
  frame.continues = stops.length > 4;
  for (let i = 0; i < 4; i++) {
    const stop = frame.continues && i === 3 ? stops.at(-1) : stops[i];
    frame[`stop${i + 1}`] = stop?.place.name ?? '';
    const connections = stop?.connections ?? [];
    frame[`connection${i + 1}`] = connections.includes('metro') ? (connections.includes('commuter') ? 'both' : 'metro') : connections.includes('commuter') ? 'cercanias' : '';
  }
  return frame;
}

function headerRoundel(): VNode {
  const node = cercaniasRoundel(108, 94, 24);
  const circle = node.children[0] as VNode;
  const mark = node.children[1] as VNode;
  circle.attrs.fill = '#fff';
  mark.attrs.fill = '#df0026';
  return node;
}

function label(value: string, x: number, y: number, size: number, width: number, fill = '#15141c', weight = 700): VNode {
  // Use known font metrics, squeezing only text too long for its allotted box.
  const natural = Array.from(value).length * size * 0.66;
  return h('text', { x, y, fill, 'font-family': 'Helvetica, Arial, Liberation Sans, sans-serif', 'font-size': size,
    'font-weight': weight, ...(natural > width ? { textLength: width, lengthAdjust: 'spacingAndGlyphs' } : {}) }, [value]);
}

/** Proportions from one oblique photograph; drawing units are not physical dimensions. */
export function drawing(frame: Values, options: Values): VNode {
  const colors = lineColors(str(frame.line));
  const stops = [1, 2, 3, 4].map(i => upper(frame[`stop${i}`]));
  const nodes: VNode[] = [
    h('title', {}, ['Pantalla interior de Cercanías Civia']),
    h('rect', { x: 2, y: 2, width: 796, height: 636, rx: 30, fill: '#b5b7ad', stroke: '#73776f', 'stroke-width': 4 }),
    h('rect', { x: 40, y: 34, width: 720, height: 558, rx: 3, fill: '#101210' }),
    h('rect', { x: 62, y: 56, width: 676, height: 514, fill: '#f1f0f5' }),
    h('rect', { x: 62, y: 56, width: 676, height: 188, fill: '#df0026' }),
    h('rect', { x: 62, y: 140, width: 676, height: 104, fill: colors.background }),
    headerRoundel(),
    label([str(frame.temperature ?? options.temperature), str(frame.time)].filter(Boolean).join('  |  '), 560, 96, 20, 162, '#fff', 400),
    label(upper(frame.line), 80, 207, 42, 105, colors.foreground),
    label(upper(frame.destination), 194, 204, 32, 510, colors.foreground),
    label(upper(options.unit), 638, 231, 13, 84, colors.foreground),
  ];
  const populated = stops.map((s, i) => s ? i : -1).filter(i => i >= 0);
  if (populated.length) {
    const first = populated[0]!;
    const last = populated[populated.length - 1]!;
    const compressed = Boolean(frame.continues && stops[3]);
    nodes.push(h('path', { d: `M62 266 H78 Q106 266 106 292 V${compressed ? 434 : 302 + last * 66}`, fill: 'none', stroke: '#b7c9dd', 'stroke-width': 7 }));
    // The reference shows omitted stops as a dashed route segment, not text.
    if (compressed) nodes.push(h('path', { d: 'M106 434 V500', fill: 'none', stroke: '#b7c9dd', 'stroke-width': 7, 'stroke-dasharray': '5 5' }));
    for (const i of populated) {
      const y = 302 + i * 66;
      nodes.push(h('circle', { cx: 106, cy: y, r: 11, fill: i === first || i === last ? '#5698c7' : '#f1f0f5', stroke: '#5698c7', 'stroke-width': 5 }));
      const connection = str(frame[`connection${i + 1}`]);
      nodes.push(label(stops[i]!, 151, y + 9, 25, connection ? 430 : 540));
      if (connection === 'metro' || connection === 'both') nodes.push(metro(645, y));
      if (connection === 'cercanias' || connection === 'both') nodes.push(cercaniasRoundel(704, y, 17));
    }
  }
  return h('svg', { viewBox: '0 0 800 640', role: 'img', 'aria-label': 'Pantalla interior de Cercanías Civia' }, nodes);
}

export const renderToString = (frame: Values, options: Values): string => toDocument(drawing(frame, options));
const impl: ReplicaImpl = {
  present, blank, renderToString,
  mount(host, initialOptions) {
    let options = initialOptions;
    let frame: Values = {};
    let element = toDom(drawing(frame, options), host.ownerDocument);
    host.replaceChildren(element);
    const update = () => { const next = toDom(drawing(frame, options), host.ownerDocument); element.replaceWith(next); element = next; };
    return { setFrame(value) { frame = value; update(); }, setOptions(value) { options = value; update(); }, destroy() { element.remove(); } };
  },
};
export default impl;
