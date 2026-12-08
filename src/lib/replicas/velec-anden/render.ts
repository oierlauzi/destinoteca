import { DotMatrix, DotTransition, h, helveticaWidth, num, toDocument, toDom, type DotModule, type DotState, type VNode } from '../../hardware';
import { CRT_CELL, CRT_STROKE, crtTextPath } from '../../hardware/fonts/velec-crt';
import { velec5x7, velecFold } from '../../hardware/fonts/velec-5x7';
import { cylinderFlap, type CylinderFlapLook } from '../../hardware/skins/cylinder-flap';
import type { Ticker } from '../../player/ticker';
import type { VelecFrame, VelecLayout, VelecOptions } from './def';
import { BADGE, FACE, GRID, LAYOUT, MODULE, MODULE_INSET, SCREEN, SERVICE, WINDOW } from './geometry';
import { sagemLogo, sagemLogoWidth } from './sagem-logo';
import { velecLogo, velecLogoWidth } from './velec-logo';

const FONT = 'Helvetica, Arial, Liberation Sans, sans-serif';
/** Helvetica's capitals, as a share of the font size. */
const CAP = 0.718;

/** The coloured half of the cylinders, and the vinyl of the legends: a yellow going on lime. */
const LIME = '#e2ec3c';
const LEGEND = '#dfee5c';
/** On the signs with a field for the kind of train, that field and the legend are white. */
const WHITE_DOT = '#eeeee4';
const WHITE_LEGEND = '#ecece4';
const UNLIT = '#151515';
/** The yellow-green of the monochrome screen. */
const PHOSPHOR = '#e6f43c';

const LIME_LOOK: CylinderFlapLook = { lit: LIME, unlit: UNLIT };
const WHITE_LOOK: CylinderFlapLook = { lit: WHITE_DOT, unlit: UNLIT };

// --- The modules ----------------------------------------------------------------------

const windowAt = (x: number, y: number): DotModule => ({ x: WINDOW.x + x + MODULE_INSET.x, y: WINDOW.y + y + MODULE_INSET.y });

/** The modules of a layout: time (4), destination (14), and the service field (8) where there is one. */
export function modules(layout: VelecLayout): { time: DotModule[]; destination: DotModule[]; service: DotModule[] } {
  const column = (c: number) => LAYOUT.left + c * MODULE.step;
  return {
    time: LAYOUT.timeColumns.map((c) => windowAt(column(c), LAYOUT.timeTop)),
    destination: Array.from({ length: LAYOUT.destinationCells }, (_, c) => windowAt(column(c), LAYOUT.destinationTop)),
    service: layout === 'servicio' ? Array.from({ length: SERVICE.cells }, (_, c) => windowAt(SERVICE.left + c * SERVICE.step, LAYOUT.timeTop)) : [],
  };
}

/** A module's tile: dark, standing a little proud of the window's back, so it throws a shadow down and to the right. */
function tile(module: DotModule): VNode[] {
  const x = module.x - MODULE_INSET.x;
  const y = module.y - MODULE_INSET.y;
  return [
    h('rect', { x: num(x + 0.25), y: num(y + 0.35), width: MODULE.width, height: MODULE.height, rx: 0.2, fill: '#000000', 'fill-opacity': 0.55 }),
    h('rect', { x: num(x), y: num(y), width: MODULE.width, height: MODULE.height, rx: 0.2, fill: '#242525', stroke: '#3b3c3b', 'stroke-width': 0.1 }),
  ];
}

const matrix = (list: DotModule[], cols = 5): DotMatrix<CylinderFlapLook> =>
  new DotMatrix<CylinderFlapLook>({ modules: list, cols, rows: 7, pitch: 1, skin: cylinderFlap(), backing: (module) => tile(module) });

/** The hours without a leading zero, as «9h01»: the module of the tens stays blank. */
export function timeCells(time: string): string[] {
  const match = /^\s*(\d{1,2})\s*[:h.]\s*(\d{2})\s*$/.exec(time);
  if (!match) return Array.from(time.replace(/[:h]/, '').padEnd(4)).slice(0, 4);
  const hours = match[1]!.replace(/^0/, '').padStart(2, ' ');
  return [...hours, ...match[2]!];
}

/** Characters as exactly `cells` modules, left-aligned. */
const cellsOf = (value: string, cells: number): string[] => Array.from(velecFold(value).padEnd(cells)).slice(0, cells);

/** What every module of a layout shows: time, destination, then the service field. With the idle message, nothing. */
export function dotState(frame: VelecFrame, layout: VelecLayout): DotState {
  const idle = Boolean(frame.idle?.trim());
  const time = idle ? cellsOf('', 4) : timeCells(frame.time ?? '');
  const destination = cellsOf(idle ? '' : (frame.destination ?? ''), LAYOUT.destinationCells);
  const service = layout === 'servicio' ? cellsOf(idle ? '' : (frame.service ?? ''), SERVICE.cells) : [];
  return [...time, ...destination, ...service].map((char) => velec5x7(char));
}

/** The colon between hours and minutes of the service layout: lit whenever a time is shown. */
const colonState = (frame: VelecFrame): DotState => [[timeCells(frame.time ?? '').join('').trim() && !frame.idle?.trim() ? SERVICE.colon.dots.reduce((bits, row) => bits | (1 << row), 0) : 0]];

// --- The face and the window ----------------------------------------------------------

function face(prefix: string, lit: boolean): VNode[] {
  return [
    h('defs', {}, [
      h('linearGradient', { id: `${prefix}-face`, x1: 0, y1: 0, x2: 0, y2: 1 }, [
        h('stop', { offset: 0, 'stop-color': '#232424' }),
        h('stop', { offset: 0.5, 'stop-color': '#161717' }),
        h('stop', { offset: 1, 'stop-color': '#111212' }),
      ]),
      h('linearGradient', { id: `${prefix}-back`, x1: 0, y1: 0, x2: 0, y2: 1 }, lit
        ? [
            h('stop', { offset: 0, 'stop-color': '#2c2f2e' }),
            h('stop', { offset: 0.3, 'stop-color': '#202322' }),
            h('stop', { offset: 1, 'stop-color': '#181a19' }),
          ]
        : [
            h('stop', { offset: 0, 'stop-color': '#1f2221' }),
            h('stop', { offset: 1, 'stop-color': '#181a19' }),
          ]),
      // The tube in the top of the window lights a band under it, fading downwards.
      ...(lit
        ? [
            h('linearGradient', { id: `${prefix}-light`, x1: 0, y1: 0, x2: 0, y2: 1 }, [
              h('stop', { offset: 0, 'stop-color': '#d9ddd6', 'stop-opacity': 0.95 }),
              h('stop', { offset: 0.35, 'stop-color': '#9ea39c', 'stop-opacity': 0.45 }),
              h('stop', { offset: 1, 'stop-color': '#5b605b', 'stop-opacity': 0 }),
            ]),
          ]
        : []),
    ]),
    h('rect', { x: 0, y: 0, width: FACE.width, height: FACE.height, rx: 0.6, fill: `url(#${prefix}-face)` }),
    h('rect', { x: 0.15, y: 0.15, width: FACE.width - 0.3, height: FACE.height - 0.3, rx: 0.5, fill: 'none', stroke: '#3a3c3c', 'stroke-width': 0.3 }),
  ];
}

function legend(text: string, x: number, top: number, width: number, color: string, cap: number = LAYOUT.legend.cap): VNode {
  return h(
    'text',
    { x: num(x), y: num(top + cap), 'font-size': num(cap / CAP), fill: color, textLength: num(width), lengthAdjust: 'spacingAndGlyphs' },
    [text],
  );
}

function windowScene(layout: VelecLayout, prefix: string, platform: string, lit: boolean, slots?: Record<string, SVGElement>): VNode[] {
  const x0 = WINDOW.x;
  const y0 = WINDOW.y;
  const color = layout === 'anden' ? LEGEND : WHITE_LEGEND;
  const nodes: VNode[] = [
    h('rect', { x: x0 - 0.3, y: y0 - 0.3, width: WINDOW.width + 0.6, height: WINDOW.height + 0.6, fill: '#070808' }),
    h('rect', { x: x0, y: y0, width: WINDOW.width, height: WINDOW.height, fill: `url(#${prefix}-back)` }),
    ...(lit
      ? [
          h('rect', { x: x0, y: y0, width: WINDOW.width, height: LAYOUT.light * 2.2, fill: `url(#${prefix}-light)` }),
          h('rect', { x: x0, y: y0, width: WINDOW.width, height: 0.5, fill: '#eef0ea', 'fill-opacity': 0.8 }),
        ]
      : []),
    ...LAYOUT.strips.spans.map(([a, b]) =>
      h('rect', { x: num(x0 + a), y: num(y0 + LAYOUT.strips.top), width: num(b - a), height: LAYOUT.strips.height, fill: '#0b0c0c' }),
    ),
  ];
  const legends: VNode[] = [];
  if (layout === 'anden') {
    legends.push(legend('HORA', x0 + LAYOUT.legend.left, y0 + LAYOUT.legend.horaTop, 14.4, color));
    // The «h» between the hours and the minutes, centred in the third column.
    const centre = x0 + LAYOUT.left + 2 * MODULE.step + MODULE.width / 2;
    legends.push(h('text', { x: num(centre), y: num(y0 + LAYOUT.h.baseline), 'font-size': num(LAYOUT.h.height / 0.74), fill: color, 'text-anchor': 'middle', textLength: 2.5, lengthAdjust: 'spacingAndGlyphs' }, ['h']));
  }
  const destino = LAYOUT.destino;
  legends.push(legend('DESTINO', x0 + LAYOUT.legend.left - 0.4, y0 + destino.baseline - destino.cap, destino.width, color, destino.cap));
  nodes.push(h('g', { 'font-family': FONT }, legends));
  if (layout === 'anden') nodes.push(...plate(platform, slots));
  return nodes;
}

/** The size the platform number is set at, to its own Helvetica width. */
function plateDigits(platform: string): { size: number; width: number } {
  const size = LAYOUT.plate.digit / CAP;
  return { size, width: helveticaWidth(platform, size) };
}

function plate(platform: string, slots?: Record<string, SVGElement>): VNode[] {
  const p = LAYOUT.plate;
  const x = WINDOW.x + p.right - p.width;
  const y = WINDOW.y + p.top;
  const s = p.stroke;
  const digits = plateDigits(platform);
  return [
    h('g', { display: platform.trim() ? undefined : 'none' }, [
      h('rect', { x: num(x + s / 2), y: num(y + s / 2), width: num(p.width - s), height: num(p.height - s), rx: p.radius, fill: 'none', stroke: LEGEND, 'stroke-width': s }),
      h(
        'text',
        {
          x: num(x + p.width / 2), y: num(y + p.height / 2 + p.digit / 2), 'font-size': num(digits.size), 'font-family': FONT, fill: LEGEND, 'text-anchor': 'middle',
          textLength: num(Math.max(digits.width, 0.01)), lengthAdjust: 'spacingAndGlyphs',
        },
        [platform],
        slots ? (element) => (slots.plate = element) : undefined,
      ),
    ], slots ? (element) => (slots.plateBox = element) : undefined),
  ];
}

function badge(brand: VelecOptions['brand']): VNode[] {
  if (brand === 'velec') {
    const b = BADGE.velec;
    const width = velecLogoWidth(b.height);
    return [velecLogo(FACE.width - b.right - width, FACE.height - b.bottom - b.height, b.height, '#e8e5d6')];
  }
  if (brand === 'sagem') {
    const b = BADGE.sagem;
    const x = FACE.width - b.right - b.width;
    const y = FACE.height - b.bottom - b.height;
    const logoHeight = b.height * 0.44;
    const logoWidth = sagemLogoWidth(logoHeight);
    return [
      h('rect', { x: num(x), y: num(y), width: b.width, height: b.height, rx: 0.15, fill: '#060606', stroke: '#4a4a4a', 'stroke-width': 0.12 }),
      sagemLogo(x + (b.width - logoWidth) / 2, y + (b.height - logoHeight) / 2, logoHeight, '#f0f0f0'),
    ];
  }
  return [];
}

// --- The screen -------------------------------------------------------------------------

/** The tube's face inside the opening: a rounded box whose sides bow out a little. */
export function tube(): { x: number; y: number; width: number; height: number; d: string } {
  const b = SCREEN.bulge;
  const x0 = SCREEN.x + SCREEN.inset.x + b;
  const y0 = SCREEN.y + SCREEN.inset.top + b;
  const x1 = SCREEN.x + SCREEN.width - SCREEN.inset.x - b;
  const y1 = SCREEN.y + SCREEN.height - SCREEN.inset.bottom - b;
  const r = SCREEN.corner;
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  const p = (x: number, y: number) => `${num(x)},${num(y)}`;
  const d =
    `M${p(x0 + r, y0)}Q${p(cx, y0 - 2 * b)} ${p(x1 - r, y0)}Q${p(x1, y0)} ${p(x1, y0 + r)}` +
    `Q${p(x1 + 2 * b, cy)} ${p(x1, y1 - r)}Q${p(x1, y1)} ${p(x1 - r, y1)}` +
    `Q${p(cx, y1 + 2 * b)} ${p(x0 + r, y1)}Q${p(x0, y1)} ${p(x0, y1 - r)}` +
    `Q${p(x0 - 2 * b, cy)} ${p(x0, y0 + r)}Q${p(x0, y0)} ${p(x0 + r, y0)}Z`;
  return { x: x0, y: y0, width: x1 - x0, height: y1 - y0, d };
}

const TUBE = tube();
/** One character of the monochrome screen. */
export const CHAR = TUBE.width / GRID.cellsAcross;
const ROW = GRID.rowStep * CHAR;
const CAP_HEIGHT = GRID.cap * CHAR;
const TEXT_LEFT = TUBE.x + GRID.left * TUBE.width;
const TEXT_TOP = TUBE.y + GRID.top * TUBE.height;

/** The stops of a frame, as a list. */
export const stopList = (frame: VelecFrame): string[] =>
  (frame.stops ?? '')
    .split(',')
    .map((stop) => stop.trim())
    .filter(Boolean);

/** A name cut to the screen's ten characters, as «LISBOA-ROS». */
const ten = (value: string): string => velecFold(value).slice(0, 10).padEnd(10);

/**
 * The seven rows of stops: «- » and a name, twice, filled down the left
 * column first. Each row keeps both dashes even where a column has run
 * out of stops («- MONTE ABRA-»).
 */
export function stopRows(frame: VelecFrame): string[] {
  const stops = stopList(frame).slice(0, 14);
  if (stops.length === 0) return [];
  return Array.from({ length: 7 }, (_, r) => `- ${ten(stops[r] ?? '')}- ${ten(stops[r + 7] ?? '')}`.trimEnd());
}

/** «18:50» as the screen writes it after «H:», «1850». */
const hhmm = (time: string): string => {
  const match = /^\s*(\d{1,2})\s*[:h.]?\s*(\d{2})\s*$/.exec(time);
  return match ? `${match[1]!.padStart(2, '0')}${match[2]}` : velecFold(time).replace(/\s/g, '').slice(0, 4);
};

/** What the monochrome screen draws: big text and small text, as paths along the strokes' centres. */
export function monochromeText(frame: VelecFrame): { big: string; small: string } {
  const big: string[] = [];
  const small: string[] = [];
  const bigAt = (text: string, col: number, top: number) => big.push(crtTextPath(text, TEXT_LEFT + col * CHAR, top, CHAR, CAP_HEIGHT));
  const smallAt = (text: string, col: number, top: number) => {
    const height = CAP_HEIGHT * GRID.small.height;
    small.push(crtTextPath(text, TEXT_LEFT + col * CHAR, top + CAP_HEIGHT - height, CHAR * GRID.small.width, height));
  };
  const idle = frame.idle?.trim();
  if (idle) {
    bigAt('PROXIMO SERVICO', GRID.idle.left, TUBE.y + GRID.idle.tops[0] * TUBE.height);
    bigAt(`NESTA LINHA AS ${idle}`, GRID.idle.left, TUBE.y + GRID.idle.tops[1] * TUBE.height);
  } else {
    stopRows(frame).forEach((row, r) => bigAt(row, 0, TEXT_TOP + r * ROW));
    const next = (frame.next ?? '').trim();
    if (next) {
      const top = TEXT_TOP + 7 * ROW;
      smallAt('COMB.SEGUINTE:', 0, top);
      bigAt(ten(next), 8, top);
      smallAt('H:', 18, top);
      bigAt(hhmm(frame.nextTime ?? ''), 20, top);
    }
  }
  return { big: big.join(''), small: small.join('') };
}

function screenDefs(prefix: string, crt: boolean): VNode {
  return h('defs', {}, [
    h('clipPath', { id: `${prefix}-tube` }, [h('path', { d: TUBE.d })]),
    // The glass of the tube: darker towards its rim.
    h('radialGradient', { id: `${prefix}-glass`, cx: 0.5, cy: 0.48, r: 0.62 }, [
      h('stop', { offset: 0, 'stop-color': crt ? '#18201c' : '#141a17' }),
      h('stop', { offset: 0.75, 'stop-color': '#0f1411' }),
      h('stop', { offset: 1, 'stop-color': '#060807' }),
    ]),
    h('radialGradient', { id: `${prefix}-vignette`, cx: 0.5, cy: 0.5, r: 0.72 }, [
      h('stop', { offset: 0.55, 'stop-color': '#000000', 'stop-opacity': 0 }),
      h('stop', { offset: 1, 'stop-color': '#000000', 'stop-opacity': 0.6 }),
    ]),
    h('linearGradient', { id: `${prefix}-reflection`, x1: 0, y1: 0, x2: 0.6, y2: 1 }, [
      h('stop', { offset: 0, 'stop-color': '#ffffff', 'stop-opacity': 0.1 }),
      h('stop', { offset: 0.45, 'stop-color': '#ffffff', 'stop-opacity': 0.03 }),
      h('stop', { offset: 0.46, 'stop-color': '#ffffff', 'stop-opacity': 0 }),
    ]),
    // The scan lines the beam draws, close enough to read as texture.
    h('pattern', { id: `${prefix}-scan`, width: 1, height: 0.3, patternUnits: 'userSpaceOnUse' }, [
      h('rect', { x: 0, y: 0.18, width: 1, height: 0.12, fill: '#000000', 'fill-opacity': 0.42 }),
    ]),
    // The phosphor's glow: a wide soft halo and a tight one under the sharp trace.
    h('filter', { id: `${prefix}-bloom`, x: -0.1, y: -0.2, width: 1.2, height: 1.4 }, [
      h('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: 0.7, result: 'blur' }),
      h('feComponentTransfer', { in: 'blur', result: 'wide' }, [h('feFuncA', { type: 'linear', slope: 0.55 })]),
      h('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: 0.12, result: 'tight' }),
      h('feMerge', {}, [h('feMergeNode', { in: 'wide' }), h('feMergeNode', { in: 'tight' }), h('feMergeNode', { in: 'SourceGraphic' })]),
    ]),
  ]);
}

/** The bezel round the screen, and the tube's dark glass. */
function screenBody(prefix: string): VNode[] {
  return [
    h('rect', { x: SCREEN.x - 0.3, y: SCREEN.y - 0.3, width: SCREEN.width + 0.6, height: SCREEN.height + 0.6, fill: '#2a2c2c' }),
    h('rect', { x: SCREEN.x, y: SCREEN.y, width: SCREEN.width, height: SCREEN.height, fill: '#050606' }),
    h('path', { d: TUBE.d, fill: `url(#${prefix}-glass)`, stroke: '#1d2220', 'stroke-width': 0.35 }),
  ];
}

/** What lies over the text: scan lines, the darkening towards the rim and a reflection on the glass. */
function screenOverlay(prefix: string, crt: boolean): VNode[] {
  if (!crt) return [];
  return [
    h('g', { 'clip-path': `url(#${prefix}-tube)` }, [
      h('rect', { x: TUBE.x - 1, y: TUBE.y - 1, width: TUBE.width + 2, height: TUBE.height + 2, fill: `url(#${prefix}-scan)` }),
      h('path', { d: TUBE.d, fill: `url(#${prefix}-vignette)` }),
      h('path', { d: TUBE.d, fill: `url(#${prefix}-reflection)` }),
    ]),
  ];
}

function monochromeNodes(frame: VelecFrame, prefix: string, crt: boolean): VNode[] {
  const text = monochromeText(frame);
  const common = { fill: 'none', stroke: PHOSPHOR, 'stroke-linecap': 'square', 'stroke-linejoin': 'round' };
  return [
    h('g', crt ? { filter: `url(#${prefix}-bloom)` } : {}, [
      h('path', { ...common, d: text.big || 'M0,0', 'stroke-width': num((CRT_STROKE * CHAR) / CRT_CELL) }),
      h('path', { ...common, d: text.small || 'M0,0', 'stroke-width': num((CRT_STROKE * CHAR * GRID.small.width) / CRT_CELL) }),
    ]),
  ];
}

// --- The colour screen of the Azambuja line ---------------------------------------------

/**
 * The colour screen: a blue bar headed «PARAGENS:», the stops in white in
 * two columns of seven, each after a dash, and a blue bar at the foot,
 * «Observações : PARTIDA» (Moscavide and Vila Franca de Xira, Google Maps).
 * Its lettering is a plain sans-serif, upper case with accents.
 */
export const COLOUR = {
  header: { top: 0.09, height: 0.12, text: 0.055 },
  rows: { top: 0.27, step: 0.072, cap: 0.042, columns: [0.06, 0.53], width: 0.4 },
  footer: { top: 0.8, height: 0.11, text: 0.045 },
  blue: '#2a3be0',
  white: '#f4f4f4',
} as const;

/** Up to twelve characters, upper case, accents kept: «LISBOA-ORIEN», «BRAÇO PRATA». */
export const twelve = (value: string): string => value.toLocaleUpperCase('pt').slice(0, 12).trim();

function colourNodes(frame: VelecFrame, prefix: string, crt: boolean): VNode[] {
  const t = TUBE;
  const y = (k: number) => t.y + k * t.height;
  const nodes: VNode[] = [];
  const text = (value: string, x: number, baseline: number, cap: number, width: number, weight = 700): VNode =>
    h('text', {
      x: num(x), y: num(baseline), 'font-size': num(cap / CAP), 'font-weight': weight, fill: COLOUR.white,
      textLength: num(Math.min(width, helveticaWidth(value, cap / CAP, weight === 700))), lengthAdjust: 'spacingAndGlyphs',
    }, [value]);
  const idle = frame.idle?.trim();
  const stops = idle ? [] : stopList(frame).slice(0, 14);
  if (stops.length || idle) {
    const hc = COLOUR.header;
    nodes.push(h('rect', { x: num(t.x), y: num(y(hc.top)), width: num(t.width), height: num(hc.height * t.height), fill: COLOUR.blue }));
    const label = 'P A R A G E N S :';
    nodes.push(text(label, t.x + 0.05 * t.width, y(hc.top + hc.height / 2) + (hc.text * t.height) / 2, hc.text * t.height, 0.42 * t.width));
    const rc = COLOUR.rows;
    stops.forEach((stop, i) => {
      const column = Math.floor(i / 7);
      const row = i % 7;
      const cap = rc.cap * t.height;
      nodes.push(text(`-${twelve(stop)}`, t.x + rc.columns[column]! * t.width, y(rc.top + row * rc.step) + cap, cap, rc.width * t.width));
    });
    const fc = COLOUR.footer;
    nodes.push(h('rect', { x: num(t.x), y: num(y(fc.top)), width: num(t.width), height: num(fc.height * t.height), fill: COLOUR.blue }));
    const remarks = (frame.remarks ?? '').trim();
    const cap = fc.text * t.height;
    const base = y(fc.top + fc.height / 2) + cap / 2;
    nodes.push(text('Observações :', t.x + 0.04 * t.width, base, cap * 0.9, 0.3 * t.width, 400));
    if (remarks) nodes.push(text(remarks.toLocaleUpperCase('pt'), t.x + 0.36 * t.width, base, cap, 0.55 * t.width));
  }
  return [h('g', { 'font-family': FONT, 'clip-path': `url(#${prefix}-tube)`, ...(crt ? { filter: `url(#${prefix}-bloom)` } : {}) }, nodes)];
}

// --- Putting it together -----------------------------------------------------------------

export function describe(frame: VelecFrame, layout: VelecLayout): string {
  const idle = frame.idle?.trim();
  if (idle) return `Indicador de andén: próximo servicio en esta línea a las ${idle}`;
  const time = timeCells(frame.time ?? '').join('').trim();
  const parts = [
    time && `${time.slice(0, -2).trim()}${layout === 'anden' ? 'h' : ':'}${time.slice(-2)}`,
    layout === 'servicio' ? (frame.service ?? '').trim() : '',
    (frame.destination ?? '').trim(),
  ].filter(Boolean);
  const stops = stopList(frame);
  const out = [`Indicador de andén: ${parts.join(' · ') || 'sin servicio'}`];
  if (stops.length) out.push(`paradas: ${stops.join(', ')}`);
  if (layout === 'anden' && frame.next?.trim()) out.push(`siguiente: ${frame.next.trim()} ${(frame.nextTime ?? '').trim()}`);
  return out.join('; ');
}

export interface VelecSign {
  dots: DotMatrix<CylinderFlapLook>;
  colon?: DotMatrix<CylinderFlapLook>;
  /** How many of the dots' modules take the white look: the service field, at the end. */
  white: number;
}

export function sign(layout: VelecLayout): VelecSign {
  const m = modules(layout);
  // The colon stands where the third column's module would, centred in it.
  const centre = LAYOUT.left + 2 * MODULE.step + MODULE.width / 2;
  const colonModule = layout === 'servicio' ? windowAt(centre - SERVICE.colon.width / 2, LAYOUT.timeTop) : undefined;
  return {
    dots: matrix([...m.time, ...m.destination, ...m.service]),
    colon: colonModule
      ? new DotMatrix<CylinderFlapLook>({
          modules: [colonModule], cols: 1, rows: 7, pitch: 1, skin: cylinderFlap(),
          backing: (module) => [h('rect', { x: num(module.x - MODULE_INSET.x), y: num(module.y - MODULE_INSET.y), width: SERVICE.colon.width, height: MODULE.height, rx: 0.15, fill: '#242525' })],
        })
      : undefined,
    white: m.service.length,
  };
}

/**
 * The time and destination are lime, the service field white: the modules
 * as two matrices, one for each look, and a state split between them.
 */
function looks(s: VelecSign): { lime: DotMatrix<CylinderFlapLook>; white?: DotMatrix<CylinderFlapLook>; split(state: DotState): [DotState, DotState] } {
  const count = s.dots.spec.modules.length;
  const at = count - s.white;
  return {
    lime: new DotMatrix<CylinderFlapLook>({ ...s.dots.spec, modules: s.dots.spec.modules.slice(0, at) }),
    white: s.white ? new DotMatrix<CylinderFlapLook>({ ...s.dots.spec, modules: s.dots.spec.modules.slice(at) }) : undefined,
    split: (state) => [state.slice(0, at), state.slice(at)],
  };
}

function root(title: string, children: VNode[], slots?: Record<string, SVGElement>): VNode {
  return {
    tag: 'svg',
    attrs: { viewBox: `0 0 ${FACE.width} ${FACE.height}`, role: 'img' },
    children: [{ tag: 'title', attrs: {}, children: [title], ref: slots ? (element) => (slots.title = element) : undefined }, ...children],
  };
}

function staticScene(layout: VelecLayout, options: VelecOptions, prefix: string, slots?: Record<string, SVGElement>): VNode[] {
  return [
    ...face(prefix, options.light === true),
    ...windowScene(layout, prefix, layout === 'anden' ? String(options.platform ?? '') : '', options.light === true, slots),
    screenDefs(prefix, options.crt),
    ...screenBody(prefix),
    ...badge(options.brand),
  ];
}

const screenNodes = (frame: VelecFrame, layout: VelecLayout, prefix: string, crt: boolean): VNode[] => [
  ...(layout === 'anden' ? monochromeNodes(frame, prefix, crt) : colourNodes(frame, prefix, crt)),
  ...screenOverlay(prefix, crt),
];

export function renderToString(frame: VelecFrame, options: VelecOptions, layout: VelecLayout): string {
  const s = sign(layout);
  const m = looks(s);
  const [lime, white] = m.split(dotState(frame, layout));
  const svg = root(describe(frame, layout), [
    ...staticScene(layout, options, 'velec'),
    m.lime.render(lime, LIME_LOOK),
    ...(m.white ? [m.white.render(white, WHITE_LOOK)] : []),
    ...(s.colon ? [s.colon.render(colonState(frame), LIME_LOOK)] : []),
    ...screenNodes(frame, layout, 'velec', options.crt),
  ]);
  svg.attrs.width = 1200;
  svg.attrs.height = num((1200 * FACE.height) / FACE.width);
  return toDocument(svg, `destinoteca · indicador de andén Velec de Lisboa · https://oierlauzi.github.io/destinoteca/`);
}

// --- Live -------------------------------------------------------------------------------------

let instances = 0;

/**
 * How the modules rewrite. No film of these signs has been found: they are
 * taken to turn module after module from the left, only those that change,
 * each in a wave down its rows.
 */
const MODULE_MS = 55;
const ROW_MS = 14;

export interface MountedVelec {
  setFrame(frame: VelecFrame): void;
  setOptions(options: VelecOptions): void;
  destroy(): void;
}

export function mount(host: Element, initial: VelecOptions, env: { ticker: Ticker }, layout: VelecLayout, blankFrame: VelecFrame): MountedVelec {
  const doc = host.ownerDocument;
  const prefix = `velec${++instances}`;
  const s = sign(layout);
  const count = s.dots.spec.modules.length;
  let options = initial;
  let frame = blankFrame;
  let now = 0;
  const sweep = new DotTransition(count, 5, 7, (turn, _col, row) => turn * MODULE_MS + row * ROW_MS, { differential: true });
  const m = looks(s);
  const [limeStart, whiteStart] = m.split(sweep.at(0));
  const lime = m.lime.mount(doc, limeStart, LIME_LOOK);
  const white = m.white?.mount(doc, whiteStart, WHITE_LOOK);
  const colon = s.colon?.mount(doc, colonState(frame), LIME_LOOK);
  let slots: Record<string, SVGElement> = {};
  let screen: SVGElement | undefined;
  let element: SVGElement | undefined;

  const drawScreen = (): void => {
    if (!screen) return;
    const next = toDom(h('g', {}, screenNodes(frame, layout, prefix, options.crt)), doc);
    screen.replaceChildren(...Array.from(next.childNodes));
  };

  const build = (): void => {
    slots = {};
    element = toDom(root(describe(frame, layout), staticScene(layout, options, prefix, slots), slots), doc);
    element.append(lime.element);
    if (white) element.append(white.element);
    if (colon) element.append(colon.element);
    screen = toDom(h('g', {}), doc);
    element.append(screen);
    element.setAttribute('width', '100%');
    element.style.display = 'block';
    host.replaceChildren(element);
    drawScreen();
  };

  const paint = (): void => {
    const [a, b] = m.split(sweep.at(now));
    lime.update(a, LIME_LOOK);
    white?.update(b, WHITE_LOOK);
  };

  const draw = (): void => {
    const target = dotState(frame, layout);
    if (options.animate) sweep.retarget(target);
    else sweep.jump(target);
    paint();
    colon?.update(colonState(frame), LIME_LOOK);
    if (slots.title) slots.title.textContent = describe(frame, layout);
    drawScreen();
  };

  const unsubscribe = env.ticker.subscribe((time) => {
    now = time;
    if (!sweep.settled) paint();
  });
  build();
  draw();

  return {
    setFrame(next: VelecFrame): void {
      frame = next;
      draw();
    },
    setOptions(next: VelecOptions): void {
      options = next;
      build();
      draw();
    },
    destroy(): void {
      unsubscribe();
      element?.remove();
    },
  };
}
