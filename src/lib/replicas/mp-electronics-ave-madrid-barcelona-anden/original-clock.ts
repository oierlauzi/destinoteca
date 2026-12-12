import { h, type VNode } from '../../hardware';
import type { Angles } from '../clock-hands';
import type { HandRefs } from '../festina-adif/render';

/**
 * The clock the signs carried in their first years (Lleida, 2006 and 2008):
 * a case of light grey plastic with a narrow bezel, a white dial with a bar at every hour
 * and a short tick at every minute, and plain black hands; no second hand
 * shows in the photographs. A word under the centre, the maker's, cannot be
 * read in any of them and is not drawn.
 *
 * In the same 240-unit square as Festina's clock, centred on (120, 120).
 */
const C = 120;
/** The dial's radius is just under R, the case just over it: the bezel is narrow, as photographed. */
const R = 112;
const INK = '#16181b';
const fmt = (n: number): string => String(Math.round(n * 1000) / 1000);
const r = (k: number): number => k * R;

const hand = (length: number, tail: number, width: number): VNode[] => [
  h('rect', { x: fmt(C - r(width) / 2), y: fmt(C - r(length)), width: fmt(r(width)), height: fmt(r(length + tail)), fill: INK }),
];

export function originalClock(a: Angles, refs?: HandRefs): VNode[] {
  const rotate = (deg: number) => `rotate(${fmt(deg)} ${C} ${C})`;
  const nodes: VNode[] = [
    h('circle', { cx: C, cy: C, r: r(1.065), fill: '#d7d8d2', stroke: '#a9aba6', 'stroke-width': 1.2 }),
    h('circle', { cx: C, cy: C, r: r(1.0), fill: '#bfc1bb' }),
    h('circle', { cx: C, cy: C, r: r(0.97), fill: '#fbfbf8' }),
  ];
  for (let minute = 0; minute < 60; minute++) {
    const hour = minute % 5 === 0;
    const width = r(hour ? 0.045 : 0.014);
    const length = r(hour ? 0.2 : 0.06);
    nodes.push(h('rect', { x: fmt(C - width / 2), y: fmt(C - r(0.9)), width: fmt(width), height: fmt(length), fill: INK, transform: `rotate(${minute * 6} ${C} ${C})` }));
  }
  nodes.push(
    h('g', { transform: rotate(a.hour) }, hand(0.52, 0.12, 0.06), refs ? (element) => (refs.hour = element) : undefined),
    h('g', { transform: rotate(a.minute) }, hand(0.82, 0.14, 0.045), refs ? (element) => (refs.minute = element) : undefined),
    h('circle', { cx: C, cy: C, r: r(0.05), fill: INK }),
  );
  return nodes;
}
