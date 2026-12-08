import { num } from '../svg';
import { velecFold } from './velec-5x7';

/**
 * The characters of the monochrome screens on the platform signs of Lisbon's
 * suburban lines: tall capitals traced by the beam in thin strokes, with the
 * round letters drawn as rounded boxes and an A with straight legs whose
 * two top corners are cut.
 *
 * They are drawn here as strokes along their centre line. Each glyph is
 * designed 3 units wide and 8.5 tall, and set CRT_WIDTH wide in a cell 6
 * units wide, with strokes CRT_STROKE thick: the proportions of the
 * photographs (Sintra, 2026), where the glow of the phosphor makes the
 * strokes look thicker than they are. Paths use only M, L, H, V, Q and Z,
 * all absolute, so that they can be moved and scaled by arithmetic.
 *
 * What the photographs show is kept apart from what was drawn to match.
 */
export const CRT_CELL = 6;
export const CRT_STROKE = 0.65;
/** How wide a glyph's centre lines are set in its cell. */
export const CRT_WIDTH = 3.7;
/** From the top of a cell to the centre of a capital's top stroke. */
export const CRT_TOP = CRT_STROKE / 2;
/** Between the centres of a capital's top and bottom strokes. */
export const CRT_CAP = 8.5;

/** Glyphs are designed 3 units wide. */
const DESIGN_WIDTH = 3;

const O = 'M1,0H2Q3,0 3,1V7.5Q3,8.5 2,8.5H1Q0,8.5 0,7.5V1Q0,0 1,0Z';
const P = 'M0,8.5V0H2Q3,0 3,1V3.4Q3,4.4 2,4.4H0';

const SEEN: Record<string, string> = {
  // «- PORT.SINTR- QUELUZ-BEL», «COMB.SEGUINTE: LISBOA-ROS H: 1850» and the
  // rest of the screen at Sintra; «PROXIMO SERVICO NESTA LINHA AS 21:06».
  A: 'M0,8.5V1.8L0.9,0H2.1L3,1.8V8.5M0,4.4H3',
  B: 'M0,0V8.5H2Q3,8.5 3,7.5V5.2Q3,4.1 2,4.1H0M0,0H1.8Q2.8,0 2.8,1V3.1Q2.8,4.1 1.8,4.1',
  C: 'M3,1.5V1Q3,0 2,0H1Q0,0 0,1V7.5Q0,8.5 1,8.5H2Q3,8.5 3,7.5V7',
  D: 'M0,0H1.8Q3,0 3,1.2V7.3Q3,8.5 1.8,8.5H0Z',
  E: 'M3,0H0V8.5H3M0,4.1H2.6',
  F: 'M3,0H0V8.5M0,4.1H2.6',
  G: 'M3,1.5V1Q3,0 2,0H1Q0,0 0,1V7.5Q0,8.5 1,8.5H2Q3,8.5 3,7.5V4.6H1.7',
  H: 'M0,0V8.5M3,0V8.5M0,4.1H3',
  I: 'M1.5,0V8.5',
  L: 'M0,0V8.5H3',
  M: 'M0,8.5V0L1.5,4.4L3,0V8.5',
  N: 'M0,8.5V0L3,8.5V0',
  O,
  P,
  Q: `${O}M1.8,6.6L3.1,8.9`,
  R: `${P}M1.4,4.4L3,8.5`,
  S: 'M3,1.4V1Q3,0 2,0H1Q0,0 0,1V3Q0,4.1 1,4.1H2Q3,4.1 3,5.2V7.5Q3,8.5 2,8.5H1Q0,8.5 0,7.5V7.1',
  T: 'M0,0H3M1.5,0V8.5',
  U: 'M0,0V7.5Q0,8.5 1,8.5H2Q3,8.5 3,7.5V0',
  V: 'M0,0L1.5,8.5L3,0',
  X: 'M0,0L3,8.5M3,0L0,8.5',
  Z: 'M0,0H3L0,8.5H3',
  '0': O,
  '1': 'M0.4,1.8L1.9,0V8.5',
  '2': 'M0,1.2V1Q0,0 1,0H2Q3,0 3,1V3.2Q3,4.1 2.2,4.6L0,6.2V8.5H3',
  '5': 'M3,0H0V3.8H2Q3,3.8 3,4.8V7.5Q3,8.5 2,8.5H1Q0,8.5 0,7.5V7.2',
  '6': 'M2.8,0H1Q0,0 0,1V7.5Q0,8.5 1,8.5H2Q3,8.5 3,7.5V5Q3,4 2,4H0',
  '8': 'M1,0H2Q3,0 3,1V3.1Q3,4.1 2,4.1H1Q0,4.1 0,3.1V1Q0,0 1,0ZM1,4.1H2Q3,4.1 3,5.1V7.5Q3,8.5 2,8.5H1Q0,8.5 0,7.5V5.1Q0,4.1 1,4.1Z',
  '-': 'M0.2,4.6H2.8',
  '.': 'M1.5,8.1V8.5',
  ':': 'M1.5,2.9V3.3M1.5,8.1V8.5',
};

/** Not seen on any photographed screen yet: drawn to match. */
const RECONSTRUCTED: Record<string, string> = {
  J: 'M3,0V7.5Q3,8.5 2,8.5H1Q0,8.5 0,7.5V6.8',
  K: 'M0,0V8.5M3,0L0.2,4.6M1.1,3.6L3,8.5',
  W: 'M0,0V8.5L1.5,4.6L3,8.5V0',
  Y: 'M0,0L1.5,4.2L3,0M1.5,4.2V8.5',
  '3': 'M0,0H3L1.2,3.6H2Q3,3.6 3,4.6V7.5Q3,8.5 2,8.5H1Q0,8.5 0,7.5V7.2',
  '4': 'M2.2,8.5V0L0,5.8H3',
  '7': 'M0,0H3V1L1.2,8.5',
  '9': 'M0.2,8.5H2Q3,8.5 3,7.5V1Q3,0 2,0H1Q0,0 0,1V3.5Q0,4.5 1,4.5H3',
  '/': 'M3,0L0,8.5',
};

export const CRT_SEEN: readonly string[] = Object.keys(SEEN);
export const CRT_RECONSTRUCTED: readonly string[] = Object.keys(RECONSTRUCTED);

const GLYPHS: Record<string, string> = { ...SEEN, ...RECONSTRUCTED };

/** The screen spells like the modules: capitals, no accents. */
export const crtFold = velecFold;

/** Whether the screen has a glyph for this character (a space draws nothing, and is one). */
export const crtHas = (char: string): boolean => char === ' ' || GLYPHS[crtFold(char)] !== undefined;

/** A glyph's path moved to (x, y) and scaled by (sx, sy), number by number. */
function place(d: string, x: number, y: number, sx: number, sy: number): string {
  const out: string[] = [];
  const tokens = d.match(/[MLHVQZ]|-?\d*\.?\d+/g) ?? [];
  let command = '';
  let axis = 0;
  for (const token of tokens) {
    if (/[MLHVQZ]/.test(token)) {
      command = token;
      axis = 0;
      out.push(token);
      continue;
    }
    const value = Number(token);
    // H takes x's, V takes y's, the others alternate x and y.
    const isX = command === 'H' ? true : command === 'V' ? false : axis % 2 === 0;
    axis++;
    out.push(num(isX ? x + value * sx : y + value * sy) + (command === 'H' || command === 'V' || !isX ? ' ' : ','));
  }
  return out.join('').replace(/ ([MLHVQZ])/g, '$1').trim();
}

/**
 * The centre lines of a text set in cells of `cell` units starting at
 * (x, top), one character a cell, `height` units from the top of a cell to
 * the bottom of its capitals' strokes. Characters the screen lacks leave
 * their cell empty.
 */
export function crtTextPath(text: string, x: number, top: number, cell: number, height: number): string {
  const sx = cell / CRT_CELL;
  const sy = height / (CRT_CAP + CRT_STROKE);
  const wide = (CRT_WIDTH / DESIGN_WIDTH) * sx;
  const margin = ((CRT_CELL - CRT_WIDTH) / 2) * sx;
  let d = '';
  Array.from(crtFold(text)).forEach((char, i) => {
    const glyph = GLYPHS[char];
    if (!glyph) return;
    d += place(glyph, x + i * cell + margin, top + CRT_TOP * sy, wide, sy);
  });
  return d;
}
