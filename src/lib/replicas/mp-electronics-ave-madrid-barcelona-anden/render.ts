import { h, marqueeWindow, MarqueeRun, mpElectronicsAdif as font, scrolls, textStrip, toDocument, toDom, type VNode } from '../../hardware';
import { RealClock } from '../../model';
import type { Ticker } from '../../player/ticker';
import { angles, daySeconds } from '../clock-hands';
import { clockScene, type HandRefs } from '../festina-adif/render';
import { BEZEL, FONT_FAMILY, ledPattern, PANEL, panelBits, runsPath, UNLIT, withFaults } from '../mp-electronics-adif/render';
import { mpLogo, mpLogoWidth, mpMark } from '../mp-electronics-adif/mp-logo';
import { PLATE, PLATE_MARK } from '../mp-electronics-ave-madrid-barcelona/render';
import { legend } from '../mp-electronics-ave-madrid-barcelona/labels';
import type { AveAndenFrame, AveAndenOptions } from './def';
import {
  FACE_HEIGHT,
  FACE_WIDTH,
  FRAME,
  HEIGHT,
  layout,
  LEGEND_Y,
  PANEL_ROWS,
  ROW_Y,
  ROWS_WIDTH,
  TIME_COLS,
  TIME_TRAIN_GAP,
  TRAIN_COLS,
  WIDTH,
  type Layout,
} from './geometry';
import { originalClock } from './original-clock';

const SERIF = 'Times New Roman, Liberation Serif, Times, serif';
const SLATE = '#2a2f37';
const LEGEND = '#c9ccc8';
const LEGEND_STRONG = '#eef0ec';
const NUMBER = '#e4e6e2';
const WHITE = '#f3f3ee';
const BLUE = '#1f5aa6';
const BLUE_LIGHT = '#5f86bd';
const FRAME_COLOR = { adif: '#d3d5d9', white: '#e6e6e0' } as const;
const LINE_GAP = 32;
const CLOCK_BOX = 240;
const RESTING = 10 * 3600 + 10 * 60 + 32;

interface Panel {
  key: 'time' | 'train' | 'destination' | 'line';
  x: number;
  y: number;
  cols: number;
}

function panels(l: Layout): Panel[] {
  const x = l.rowsX;
  return [
    { key: 'time', x, y: ROW_Y.top, cols: TIME_COLS },
    { key: 'train', x: x + TIME_COLS + TIME_TRAIN_GAP, y: ROW_Y.top, cols: TRAIN_COLS },
    { key: 'destination', x, y: ROW_Y.destination, cols: ROWS_WIDTH },
    { key: 'line', x, y: ROW_Y.line, cols: ROWS_WIDTH },
  ];
}

const lineStrip = (text: string): number[] => textStrip(font.fold(text), font);

/** The running line: centred when it fits, as photographed in 2006 («AVE»), running when it does not. */
function lineBits(strip: number[], cols: number, options: AveAndenOptions, offset: number): number[] {
  if (options.lineScroll && scrolls(strip, cols)) return marqueeWindow(strip, cols, offset, LINE_GAP);
  let used = strip.length;
  while (used > 0 && !strip[used - 1]) used--;
  const left = Math.max(0, Math.floor((cols - used) / 2));
  return Array.from({ length: cols }, (_, c) => strip[c - left] ?? 0);
}

function litPaths(frame: AveAndenFrame, options: AveAndenOptions, offset: number): string[] {
  const strip = lineStrip(frame.line);
  return panels(layout(options.clockSide, options.dial)).map((panel, i) => {
    let bits: number[];
    if (panel.key === 'line') bits = lineBits(strip, panel.cols, options, offset);
    else bits = panelBits(font.fold(frame[panel.key]), panel.cols);
    return runsPath(withFaults(bits, i, options), panel.x, panel.y);
  });
}

// --- The printed face -----------------------------------------------------------------------

/** ADIF's face: «Hora | Hora | TIME» over the panels, and «Vía», «Via», «PLATFORM» stacked over the number. */
function adifFace(options: AveAndenOptions, l: Layout, frame: AveAndenFrame, refs?: Refs): VNode[] {
  const inline = (x: number, y: number, column: 'time' | 'train' | 'place'): VNode => {
    const w = legend(column, options.mode, options.regional, 'REMARKS');
    const bar = () => h('tspan', { fill: LEGEND, dx: 1.2 }, ['|']);
    const parts: VNode[] = [h('tspan', { 'font-weight': w.ca ? 400 : 700, fill: w.ca ? LEGEND : LEGEND_STRONG }, [w.es])];
    if (w.ca) parts.push(bar(), h('tspan', { 'font-weight': 700, fill: LEGEND_STRONG, dx: 1.2 }, [w.ca]));
    parts.push(bar(), h('tspan', { 'font-size': 2.8, 'font-weight': 700, fill: LEGEND, dx: 1.2, 'letter-spacing': 0.15 }, [w.en]));
    return h('text', { x, y, 'font-size': 5 }, parts);
  };
  const via = legend('platform', options.mode, options.regional, 'REMARKS');
  const p = l.platform;
  const stack: VNode[] = [];
  let y = 13;
  if (via.ca) {
    stack.push(h('text', { x: p.legendX, y, 'font-size': 7, fill: LEGEND_STRONG }, [via.es]));
    y += 7.2;
    stack.push(h('text', { x: p.legendX, y, 'font-size': 7, 'font-weight': 700, fill: LEGEND_STRONG }, [via.ca]));
  } else {
    y += 7.2;
    stack.push(h('text', { x: p.legendX, y, 'font-size': 7, 'font-weight': 700, fill: LEGEND_STRONG }, [via.es]));
  }
  stack.push(h('text', { x: p.legendX, y: y + 5.2, 'font-size': 3.8, 'font-weight': 700, 'letter-spacing': 0.15, fill: LEGEND_STRONG }, [via.en]));
  return [
    h('rect', { x: 0, y: 0, width: FACE_WIDTH, height: FACE_HEIGHT, fill: SLATE }),
    inline(l.rowsX + 0.3, LEGEND_Y.top, 'time'),
    inline(l.rowsX + TIME_COLS + TIME_TRAIN_GAP + 0.3, LEGEND_Y.top, 'train'),
    inline(l.rowsX + 0.3, LEGEND_Y.destination.adif, 'place'),
    ...stack,
    h('text', { x: p.cx, y: p.baseline, 'text-anchor': 'middle', 'font-size': 33, fill: NUMBER }, [frame.platform], refs ? (element) => (refs.platform = element) : undefined),
  ];
}

/**
 * The white face: blue italics, «Hora», «Tren», «Destinació / Destino», «Via/Vía» over a blue number.
 * English, where asked for (Madrid-Puerta de Atocha, in place of Catalan), comes lighter and
 * smaller («Hora/Time», «Procedencia/…», «Vía» over «Platform»).
 */
function whiteFace(options: AveAndenOptions, l: Layout, frame: AveAndenFrame, refs?: Refs): VNode[] {
  const style = { 'font-family': SERIF, 'font-style': 'italic', fill: BLUE };
  const english = options.english;
  const sentence = (text: string): string => text.charAt(0) + text.slice(1).toLowerCase();
  const two = (x: number, y: number, column: 'time' | 'train' | 'place' | 'platform', separator: string, size: number, anchor = 'start'): VNode => {
    const w = legend(column, options.mode, options.regional, 'REMARKS');
    const parts: VNode[] = [h('tspan', { 'font-weight': 700 }, [w.ca ?? w.es])];
    if (w.ca && w.ca !== w.es) parts.push(h('tspan', {}, [`${separator}${w.es}`]));
    if (english && column !== 'platform') parts.push(h('tspan', { 'font-size': size * 0.7, fill: BLUE_LIGHT }, [`/${sentence(w.en)}`]));
    return h('text', { x, y, 'font-size': size, 'text-anchor': anchor, ...style }, parts);
  };
  const p = l.platform;
  return [
    h('rect', { x: 0, y: 0, width: FACE_WIDTH, height: FACE_HEIGHT, fill: WHITE }),
    two(l.rowsX + 1, LEGEND_Y.top, 'time', ' / ', 7.5),
    two(l.rowsX + TIME_COLS + TIME_TRAIN_GAP + 1, LEGEND_Y.top, 'train', ' / ', 7.5),
    two(l.rowsX + 1, LEGEND_Y.destination.white, 'place', ' / ', 7.5),
    two(p.cx, 22, 'platform', '/', 8, 'middle'),
    ...(english ? [h('text', { x: p.cx, y: 26.2, 'font-size': 5, 'text-anchor': 'middle', ...style, fill: BLUE_LIGHT }, [sentence(legend('platform', options.mode, options.regional, 'REMARKS').en)])] : []),
    h('text', { x: p.cx, y: p.baseline, 'text-anchor': 'middle', 'font-size': 27, 'font-weight': 700, ...style }, [frame.platform], refs ? (element) => (refs.platform = element) : undefined),
  ];
}

// --- The whole picture ----------------------------------------------------------------------

interface Ids {
  unlit: string;
  lit: string;
  line: string;
  clip: (i: number) => string;
}

const idsFor = (prefix: string): Ids => ({ unlit: `${prefix}-u`, lit: `${prefix}-l`, line: `${prefix}-r`, clip: (i) => `${prefix}-c${i}` });

interface Refs {
  clips: SVGElement[];
  patterns: SVGElement[];
  hands: HandRefs;
  platform?: SVGElement;
}

function scene(frame: AveAndenFrame, options: AveAndenOptions, seconds: number, ids: Ids, paths: string[], refs?: Refs): VNode[] {
  const l = layout(options.clockSide, options.dial);
  const all = panels(l);
  const defs = h('defs', {}, [
    ledPattern(ids.unlit, UNLIT, false),
    ledPattern(ids.lit, options.color, true, refs ? (element) => (refs.patterns[0] = element) : undefined),
    ledPattern(ids.line, options.lineColor, true, refs ? (element) => (refs.patterns[1] = element) : undefined),
    ...all.map((_, i) => h('clipPath', { id: ids.clip(i) }, [h('path', { d: paths[i] ?? '' }, [], refs ? (element) => (refs.clips[i] = element) : undefined)])),
  ]);
  const face = options.face === 'white' ? whiteFace(options, l, frame, refs) : adifFace(options, l, frame, refs);
  const scale = l.clock.diameter / 236;
  const a = angles(seconds, options.motion);
  const clock =
    options.dial === 'original'
      ? originalClock(a, refs?.hands)
      : clockScene({ case: 'chrome', inlays: false, secondHand: 'dark', motion: options.motion, dial: options.dial === 'mp' ? 'mp-line' : 'festina' }, a, `${ids.unlit}-k`, refs?.hands);
  const leds = all.flatMap((panel, i) => [
    // A square window close round the LEDs, as photographed.
    h('rect', { x: panel.x - 0.6, y: panel.y - 0.6, width: panel.cols + 1.2, height: PANEL_ROWS + 1.2, fill: PANEL, stroke: BEZEL, 'stroke-width': 0.5 }),
    h('rect', { x: panel.x, y: panel.y, width: panel.cols, height: PANEL_ROWS, fill: `url(#${ids.unlit})` }),
    h('rect', { x: panel.x, y: panel.y, width: panel.cols, height: PANEL_ROWS, fill: `url(#${panel.key === 'line' ? ids.line : ids.lit})`, 'clip-path': `url(#${ids.clip(i)})` }),
  ]);
  return [
    defs,
    h('rect', { x: 0, y: 0, width: WIDTH, height: HEIGHT, rx: 2, fill: FRAME_COLOR[options.face], stroke: '#a9acb0', 'stroke-width': 0.6 }),
    // MP Electronics on the frame under the face: its mark alone on a plate (Lleida, 2023), or the whole logo (Tarragona).
    ...(options.plate === 'logo'
      ? [mpLogo(FRAME + l.plateX + mpLogoWidth(1.2) / 2, HEIGHT - FRAME / 2 + 0.6, 1.2, '#55595e')]
      : [
          h('rect', { x: FRAME + l.plateX - 3, y: HEIGHT - FRAME + 0.6, width: 6, height: 3.3, fill: PLATE }),
          mpMark(FRAME + l.plateX, HEIGHT - FRAME + 2, 1.6, PLATE_MARK),
        ]),
    h('g', { transform: `translate(${FRAME},${FRAME})` }, [
      ...face,
      h('g', { transform: `translate(${l.clock.cx - (CLOCK_BOX / 2) * scale},${l.clock.cy - (CLOCK_BOX / 2) * scale}) scale(${scale})` }, clock),
      ...leds,
    ]),
  ];
}

export function describe(frame: AveAndenFrame): string {
  return [frame.platform && `Vía ${frame.platform}`, frame.time, frame.train, frame.destination, frame.line].filter(Boolean).join(' · ');
}

const frameSeconds = (frame: AveAndenFrame): number => (frame.clock === undefined ? RESTING : daySeconds(frame.clock, frame.zone ?? 'Europe/Madrid'));

function root(frame: AveAndenFrame, children: VNode[], titleRef?: (element: SVGElement) => void): VNode {
  return {
    tag: 'svg',
    attrs: { viewBox: `0 0 ${WIDTH} ${HEIGHT}`, 'font-family': FONT_FAMILY, role: 'img' },
    children: [{ tag: 'title', attrs: {}, children: [describe(frame)], ref: titleRef }, ...children],
  };
}

export function renderToString(frame: AveAndenFrame, options: AveAndenOptions): string {
  const svg = root(frame, scene(frame, options, frameSeconds(frame), idsFor(`ave-anden-${options.clockSide}`), litPaths(frame, options, 0)));
  svg.attrs.width = 1200;
  svg.attrs.height = Math.round(((1200 * HEIGHT) / WIDTH) * 100) / 100;
  return toDocument(svg, 'destinoteca · teleindicador de andén de MP Electronics de la alta velocidad Madrid-Barcelona · https://oierlauzi.github.io/destinoteca/');
}

let instances = 0;
const HOLD_AFTER_MS = 1200;

export interface MountedAveAnden {
  setFrame(frame: AveAndenFrame): void;
  setOptions(options: AveAndenOptions): void;
  destroy(): void;
}

export function mount(host: Element, initial: AveAndenOptions, env: { ticker: Ticker }): MountedAveAnden {
  const doc = host.ownerDocument;
  const ids = idsFor(`aveanden${++instances}`);
  const wallClock = new RealClock();
  let options = initial;
  let frame: AveAndenFrame = { time: '', train: '', destination: '', line: '', platform: '' };
  let tick = 0;
  let anchor = { seconds: RESTING, at: 0 };
  const run = new MarqueeRun();
  let refs: Refs = { clips: [], patterns: [], hands: {} };
  let shown: string[] = [];
  let shownOffset = -1;
  let shownHands = '';
  let title: SVGElement | undefined;
  let element: SVGElement | undefined;

  const seconds = (): number =>
    frame.clock === undefined ? daySeconds(wallClock.now(), 'Europe/Madrid') : anchor.seconds + Math.min(tick - anchor.at, HOLD_AFTER_MS) / 1000;
  const offset = (): number =>
    options.lineScroll && scrolls(lineStrip(frame.line), ROWS_WIDTH) ? run.offset(tick, frame.line, options.lineSpeed) : 0;

  const build = (): void => {
    refs = { clips: [], patterns: [], hands: {} };
    shownOffset = offset();
    shown = litPaths(frame, options, shownOffset);
    element = toDom(root(frame, scene(frame, options, seconds(), ids, shown, refs), (node) => (title = node)), doc);
    element.setAttribute('width', '100%');
    element.style.display = 'block';
    host.replaceChildren(element);
    shownHands = '';
  };

  const drawLeds = (force: boolean): void => {
    const now = offset();
    if (!force && now === shownOffset) return;
    shownOffset = now;
    const next = litPaths(frame, options, now);
    next.forEach((d, i) => {
      if (d !== shown[i]) refs.clips[i]?.setAttribute('d', d);
    });
    shown = next;
  };

  const drawHands = (): void => {
    const a = angles(seconds(), options.motion);
    const key = `${a.hour.toFixed(2)}/${a.minute.toFixed(2)}/${a.second}`;
    if (key === shownHands) return;
    shownHands = key;
    const rotate = (deg: number) => `rotate(${Math.round(deg * 1000) / 1000} ${CLOCK_BOX / 2} ${CLOCK_BOX / 2})`;
    refs.hands.hour?.setAttribute('transform', rotate(a.hour));
    refs.hands.minute?.setAttribute('transform', rotate(a.minute));
    refs.hands.second?.setAttribute('transform', rotate(a.second));
  };

  const unsubscribe = env.ticker.subscribe((time) => {
    tick = time;
    drawLeds(false);
    drawHands();
  });
  build();

  return {
    setFrame(next: AveAndenFrame): void {
      frame = next;
      if (next.clock !== undefined) anchor = { seconds: frameSeconds(next), at: tick };
      if (title) title.textContent = describe(next);
      if (refs.platform) refs.platform.textContent = next.platform;
      drawLeds(true);
      drawHands();
    },
    setOptions(next: AveAndenOptions): void {
      options = next;
      build();
    },
    destroy(): void {
      unsubscribe();
      element?.remove();
    },
  };
}
