import { h, num, toDocument, toDom, type VNode } from '../../hardware';
import type { Ticker } from '../../player/ticker';
import { daySeconds } from '../clock-hands';
import { bodetLogo } from './bodet-logo';
import type { BodetRelojFrame, BodetRelojOptions } from './def';
import { across, outline, SEGMENTS, segmentsOf, type Segment } from './digits';
import { BASELINE, CELL_PAD, CENTRES, DIGIT, HOUSING, SEAMS, SECONDS_SCALE, TRAY, WORDMARK } from './geometry';

/**
 * The yellow face of a segment, with a black edge, and the black one, which
 * is lost against the plate behind it: what shows of an unlit segment is
 * the hole it turns in and the clip at its outer edge.
 */
const LIT = '#ece35c';
const LIT_EDGE = '#0c0f0e';
const UNLIT = '#252b2a';
const RECESS = '#252b2a';
const RIM = '#121615';

/** What a clock shows when nobody says what time it is. */
const RESTING = 10 * 3600 + 10 * 60 + 32;

/** Six characters: the hours without a leading zero, as «8 46 33». */
export function digitsOf(seconds: number): string[] {
  const s = Math.floor(seconds) % 86400;
  const pad = (n: number) => String(n).padStart(2, '0');
  const hours = String(Math.floor(s / 3600)).padStart(2, ' ');
  return [...hours, ...pad(Math.floor(s / 60) % 60), ...pad(s % 60)];
}

/** Where digit `i` stands: its scale and a point of an upright digit mapped onto the leaning one in the housing. */
function placeOf(i: number): { scale: number; map(x: number, y: number): [number, number] } {
  const scale = i >= 4 ? SECONDS_SCALE : 1;
  const height = DIGIT.height * scale;
  const width = DIGIT.width * scale;
  const cx = CENTRES[i]!;
  const top = BASELINE - height;
  return {
    scale,
    map: (x, y) => [cx - width / 2 + x * scale + (height / 2 - y * scale) * DIGIT.slant, top + y * scale],
  };
}

const points = (list: [number, number][]): string => list.map(([x, y]) => `${num(x)},${num(y)}`).join(' ');

/** The plate's outline, its two ends leaning like the digits. */
function trayOutline(): string {
  const lean = (DIGIT.slant * TRAY.height) / 2;
  return points([
    [TRAY.x + lean, TRAY.y],
    [TRAY.x + TRAY.width + lean, TRAY.y],
    [TRAY.x + TRAY.width - lean, TRAY.y + TRAY.height],
    [TRAY.x - lean, TRAY.y + TRAY.height],
  ]);
}

/**
 * The leaning hole a digit turns in, rounded and with a dark rim, and across
 * its middle the lip of the lower flap where the two halves hinge.
 */
function cell(i: number): VNode[] {
  const p = placeOf(i);
  const pad = CELL_PAD / p.scale;
  const box: [number, number][] = [
    [-pad, -pad],
    [DIGIT.width + pad, -pad],
    [DIGIT.width + pad, DIGIT.height + pad],
    [-pad, DIGIT.height + pad],
  ];
  const [l, r] = [p.map(-pad, DIGIT.height / 2 + DIGIT.thickness * 0.6), p.map(DIGIT.width + pad, DIGIT.height / 2 + DIGIT.thickness * 0.6)];
  const [ll, lr] = [p.map(-pad, DIGIT.height / 2 + DIGIT.thickness * 0.6 + 0.15), p.map(DIGIT.width + pad, DIGIT.height / 2 + DIGIT.thickness * 0.6 + 0.15)];
  const hole = points(box.map(([x, y]) => p.map(x, y)));
  return [
    h('polygon', { points: hole, fill: RIM, stroke: RIM, 'stroke-width': 0.66, 'stroke-linejoin': 'round' }),
    h('polygon', { points: hole, fill: RECESS, stroke: RECESS, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }),
    h('line', { x1: num(l[0]), y1: num(l[1]), x2: num(r[0]), y2: num(r[1]), stroke: '#181c1b', 'stroke-width': 0.1 }),
    h('line', { x1: num(ll[0]), y1: num(ll[1]), x2: num(lr[0]), y2: num(lr[1]), stroke: '#3a4241', 'stroke-width': 0.08 }),
  ];
}

/**
 * The clip that holds each segment, at its outer edge, as photographed in a
 * blank digit: centred on the top, left of centre on the middle and bottom,
 * high on each upright. In units of an upright digit; it hides behind its
 * segment when the segment shows yellow.
 */
const CLIPS: Record<Segment, { x: number; y: number }> = {
  a: { x: 0.5, y: 0 },
  g: { x: 0.45, y: 0.5 },
  d: { x: 0.45, y: 1 },
  f: { x: 0, y: 0.26 },
  e: { x: 0, y: 0.71 },
  b: { x: 1, y: 0.31 },
  c: { x: 1, y: 0.76 },
};
const CLIP = { long: 0.62, short: 0.36 };

function clipOutline(segment: Segment): [number, number][] {
  const { x, y } = CLIPS[segment];
  const cx = x * DIGIT.width;
  const cy = y * DIGIT.height;
  // Across the top and bottom it lies flat; on the uprights it stands.
  const [w, hh] = across(segment) ? [CLIP.long, CLIP.short] : [CLIP.short, CLIP.long];
  // It sits over the edge of the hole, mostly inside it.
  const dx = x === 0 ? w * 0.2 : x === 1 ? -w * 0.2 : 0;
  const dy = y === 0 ? hh * 0.2 : y === 1 ? -hh * 0.2 : segment === 'g' ? -hh / 2 - DIGIT.thickness / 2 : 0;
  const [l, t] = [cx + dx - w / 2, cy + dy - hh / 2];
  return [
    [l, t],
    [l + w, t],
    [l + w, t + hh],
    [l, t + hh],
  ];
}

/** The centre of a segment, which it turns over about. */
function centreOf(list: [number, number][]): [number, number] {
  const xs = list.map(([x]) => x);
  const ys = list.map(([, y]) => y);
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
}

interface SegmentRef {
  element?: SVGElement;
  clip?: SVGElement;
  centre: [number, number];
  across: boolean;
}

const segmentPaint = (lit: boolean): Record<string, string> => ({ fill: lit ? LIT : UNLIT, stroke: lit ? LIT_EDGE : UNLIT });

function segmentNodes(i: number, char: string, refs?: SegmentRef[]): VNode[] {
  const p = placeOf(i);
  const on = segmentsOf(char);
  const segments: VNode[] = [];
  const clips: VNode[] = [];
  SEGMENTS.forEach((segment) => {
    const shape = outline(segment).map(([x, y]) => p.map(x, y));
    const ref: SegmentRef = { centre: centreOf(shape), across: across(segment) };
    refs?.push(ref);
    const lit = on.has(segment);
    segments.push(
      h(
        'polygon',
        { points: points(shape), ...segmentPaint(lit), 'stroke-width': 0.1, 'stroke-linejoin': 'round' },
        [],
        refs ? (element) => (ref.element = element) : undefined,
      ),
    );
    // Over the segments, since an unlit one would cover it; its own segment hides it when lit.
    clips.push(
      h(
        'polygon',
        { points: points(clipOutline(segment).map(([x, y]) => p.map(x, y))), fill: '#323a39', stroke: RIM, 'stroke-width': 0.07, ...(lit ? { visibility: 'hidden' } : {}) },
        [],
        refs ? (element) => (ref.clip = element) : undefined,
      ),
    );
  });
  return [...segments, ...clips];
}

/** The fluorescent tube under the digits lights the plate from below, fading upwards. */
function light(prefix: string): VNode[] {
  const bottom = TRAY.y + TRAY.height;
  return [
    h('defs', {}, [
      h('linearGradient', { id: `${prefix}-lamp`, gradientUnits: 'userSpaceOnUse', x1: 0, y1: num(bottom), x2: 0, y2: TRAY.y }, [
        h('stop', { offset: 0, 'stop-color': '#f4f7ee', 'stop-opacity': 0.42 }),
        h('stop', { offset: 0.12, 'stop-color': '#e9eee6', 'stop-opacity': 0.26 }),
        h('stop', { offset: 0.55, 'stop-color': '#dfe5de', 'stop-opacity': 0.07 }),
        h('stop', { offset: 1, 'stop-color': '#dfe5de', 'stop-opacity': 0 }),
      ]),
    ]),
    h('polygon', { points: trayOutline(), fill: `url(#${prefix}-lamp)`, 'pointer-events': 'none' }),
  ];
}

function housing(prefix: string): VNode[] {
  const lean = (DIGIT.slant * TRAY.height) / 2;
  const { width, height, radius, rim } = HOUSING;
  return [
    h('defs', {}, [
      h('linearGradient', { id: `${prefix}-rim`, x1: 0, y1: 0, x2: 0, y2: 1 }, [
        h('stop', { offset: 0, 'stop-color': '#d9dcdb' }),
        h('stop', { offset: 0.5, 'stop-color': '#8f9493' }),
        h('stop', { offset: 1, 'stop-color': '#c4c8c7' }),
      ]),
      h('linearGradient', { id: `${prefix}-glass`, x1: 0, y1: 0, x2: 0, y2: 1 }, [
        h('stop', { offset: 0, 'stop-color': '#262c2b' }),
        h('stop', { offset: 1, 'stop-color': '#1d2120' }),
      ]),
    ]),
    h('rect', { x: 0, y: 0, width, height, rx: radius, fill: `url(#${prefix}-rim)` }),
    h('rect', { x: rim, y: rim, width: width - 2 * rim, height: height - 2 * rim, rx: radius - rim * 0.6, fill: '#141716' }),
    h('rect', { x: rim + 0.3, y: rim + 0.3, width: width - 2 * rim - 0.6, height: height - 2 * rim - 0.6, rx: radius - rim, fill: `url(#${prefix}-glass)` }),
    h('polygon', { points: trayOutline(), fill: '#2e3533' }),
    // The seams between the digits' modules on the plate: upright between
    // the digits, leaning like them where the minutes' panel ends.
    ...SEAMS.map(({ x, leans }) => {
      const d = leans ? lean : 0;
      return h('line', { x1: num(x + d), y1: TRAY.y, x2: num(x - d), y2: TRAY.y + TRAY.height, stroke: '#272d2c', 'stroke-width': 0.15 });
    }),
    bodetLogo(WORDMARK.x, WORDMARK.y, WORDMARK.height, '#c9cccb'),
  ];
}

const frameSeconds = (frame: BodetRelojFrame): number => (frame.time === undefined ? RESTING : daySeconds(frame.time, frame.zone ?? 'Europe/Lisbon'));

export function describe(frame: BodetRelojFrame): string {
  const d = digitsOf(frameSeconds(frame)).join('');
  return `Reloj Bodet: ${d.slice(0, 2).trim()}:${d.slice(2, 4)}:${d.slice(4)}`;
}

function scene(seconds: number, prefix: string, lit: boolean, refs?: SegmentRef[][]): VNode[] {
  const chars = digitsOf(seconds);
  return [
    ...housing(prefix),
    ...CENTRES.flatMap((_, i) => cell(i)),
    ...chars.flatMap((char, i) => {
      const list: SegmentRef[] = [];
      refs?.push(list);
      return segmentNodes(i, char, refs ? list : undefined);
    }),
    ...(lit ? light(prefix) : []),
  ];
}

function root(frame: BodetRelojFrame, children: VNode[], titleRef?: (element: SVGElement) => void): VNode {
  return {
    tag: 'svg',
    attrs: { viewBox: `0 0 ${HOUSING.width} ${HOUSING.height}`, role: 'img' },
    children: [{ tag: 'title', attrs: {}, children: [describe(frame)], ref: titleRef }, ...children],
  };
}

export function renderToString(frame: BodetRelojFrame, options?: Partial<BodetRelojOptions>): string {
  const svg = root(frame, scene(frameSeconds(frame), 'bodet', options?.light ?? true));
  svg.attrs.width = 1200;
  svg.attrs.height = num((1200 * HOUSING.height) / HOUSING.width);
  return toDocument(svg, 'destinoteca · reloj Bodet de Lisboa · https://oierlauzi.github.io/destinoteca/');
}

let instances = 0;

/** A clock frozen by hand stops once its frames stop coming: frames of a running clock arrive twice a second. */
const HOLD_AFTER_MS = 1200;
/** How long a segment takes to turn over. */
const FLIP_MS = 120;

export interface MountedBodetReloj {
  setFrame(frame: BodetRelojFrame): void;
  setOptions(options: BodetRelojOptions): void;
  destroy(): void;
}

interface Turning {
  ref: SegmentRef;
  to: boolean;
  start: number;
}

export function mount(host: Element, initial: BodetRelojOptions, env: { ticker: Ticker }): MountedBodetReloj {
  const doc = host.ownerDocument;
  const prefix = `bodet${++instances}`;
  let options = initial;
  let frame: BodetRelojFrame = {};
  let tick = 0;
  let anchor = { seconds: frameSeconds(frame), at: 0, running: false };
  let refs: SegmentRef[][] = [];
  let title: SVGElement | undefined;
  let element: SVGElement | undefined;
  let shown: string[] = [];
  let turning: Turning[] = [];

  const now = (): number => (anchor.running ? anchor.seconds + Math.min(tick - anchor.at, HOLD_AFTER_MS) / 1000 : anchor.seconds);

  const build = (): void => {
    refs = [];
    turning = [];
    shown = digitsOf(now());
    element = toDom(root(frame, scene(now(), prefix, options.light !== false, refs), (node) => (title = node)), doc);
    element.setAttribute('width', '100%');
    element.style.display = 'block';
    host.replaceChildren(element);
  };

  const paint = (ref: SegmentRef, lit: boolean, squash: number): void => {
    for (const [name, value] of Object.entries(segmentPaint(lit))) ref.element?.setAttribute(name, value);
    if (lit) ref.clip?.setAttribute('visibility', 'hidden');
    else ref.clip?.removeAttribute('visibility');
    if (squash >= 1) ref.element?.removeAttribute('transform');
    else {
      const [cx, cy] = ref.centre;
      const scale = ref.across ? `1,${num(squash)}` : `${num(squash)},1`;
      ref.element?.setAttribute('transform', `translate(${num(cx)},${num(cy)}) scale(${scale}) translate(${num(-cx)},${num(-cy)})`);
    }
  };

  const draw = (): void => {
    const chars = digitsOf(now());
    chars.forEach((char, i) => {
      if (char === shown[i]) return;
      const before = segmentsOf(shown[i] ?? ' ');
      const after = segmentsOf(char);
      SEGMENTS.forEach((segment: Segment, s) => {
        const ref = refs[i]?.[s];
        if (!ref || before.has(segment) === after.has(segment)) return;
        turning = turning.filter((t) => t.ref !== ref);
        if (options.animate) turning.push({ ref, to: after.has(segment), start: tick });
        else paint(ref, after.has(segment), 1);
      });
    });
    shown = chars;
    // A segment turns over about its long axis: it narrows to an edge, then opens on its other face.
    turning = turning.filter((t) => {
      const p = (tick - t.start) / FLIP_MS;
      if (p >= 1) {
        paint(t.ref, t.to, 1);
        return false;
      }
      paint(t.ref, p < 0.5 ? !t.to : t.to, Math.abs(Math.cos(Math.PI * Math.max(0, p))));
      return true;
    });
  };

  const unsubscribe = env.ticker.subscribe((time) => {
    tick = time;
    draw();
  });
  build();

  return {
    setFrame(next: BodetRelojFrame): void {
      frame = next;
      anchor = { seconds: frameSeconds(next), at: tick, running: next.time !== undefined };
      if (title) title.textContent = describe(next);
      draw();
    },
    setOptions(next: BodetRelojOptions): void {
      options = next;
      build();
    },
    destroy(): void {
      unsubscribe();
      element?.remove();
    },
  };
}
