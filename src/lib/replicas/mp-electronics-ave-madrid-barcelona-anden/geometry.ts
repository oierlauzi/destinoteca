import { MP_ADVANCE } from '../../hardware';
import { PANEL_ROWS } from '../mp-electronics-adif/geometry';

/**
 * Where everything goes on the platform sign of the Madrid-Barcelona
 * high-speed line, in units of the distance between two LEDs. Measured on
 * photographs of the signs at Lleida Pirineus (2006 and 2023), set square.
 *
 * Three rows of LED panels: the time and the train side by side, then the
 * destination and a running line as wide as both. Beside them the platform
 * number, printed large under its legend, and at the far end a round clock.
 * It is made in two hands, with the clock at the left end or the right.
 */
export { PANEL_ROWS };
export type ClockSide = 'left' | 'right';
/** The clocks the sign has carried: the first, white one, and the later ones of Festina and MP Electronics. */
export type ClockDial = 'original' | 'festina' | 'mp';

export const FRAME = 6;
export const FACE_WIDTH = 241;
export const FACE_HEIGHT = 67;
export const WIDTH = FACE_WIDTH + 2 * FRAME;
export const HEIGHT = FACE_HEIGHT + 2 * FRAME;

export const TIME_COLS = 5 * MP_ADVANCE;
/** The train field holds ten characters: "AVE  03082". */
export const TRAIN_COLS = 10 * MP_ADVANCE;
/** Between the time panel and the train panel, three characters' width. */
export const TIME_TRAIN_GAP = 24;
export const ROWS_WIDTH = TIME_COLS + TIME_TRAIN_GAP + TRAIN_COLS;

/**
 * Tops of the three rows, and the baselines of the legends above the first
 * two: some 1.5 LEDs clear of the windows, and on ADIF's face 2.5 over the
 * destination.
 */
export const ROW_Y = { top: 12, destination: 38, line: 53 };
export const LEGEND_Y = { top: 10, destination: { adif: 35, white: 36.2 } };

const MARGIN = 4;
/** With the clock on the left: clock, platform, rows. With it on the right, the mirror image. */
const CLOCK_CX = 32;
/**
 * The first clock is the small one: in the photographs of Lleida (2006) and
 * Madrid-Puerta de Atocha its case spans about a sixth of the face's width
 * and half its height or a little less, sitting nearer the end than the later
 * ones. Festina's and MP Electronics' are wider, near the full height of the
 * face.
 */
const CLOCK_SMALL = { cx: 26, diameter: 38 };
const CLOCK_LARGE = { cx: CLOCK_CX, diameter: 56 };
const NUMBER_CX = 77;
const PLATE_X = 117;

export interface Layout {
  rowsX: number;
  clock: { cx: number; cy: number; diameter: number };
  /** The centre of the number, and the left edge of the stacked legend over it. */
  platform: { cx: number; legendX: number; baseline: number };
  /** The centre of MP Electronics' plate, under the face. */
  plateX: number;
}

export function layout(side: ClockSide, dial: ClockDial = 'festina'): Layout {
  const clock = dial === 'original' ? CLOCK_SMALL : CLOCK_LARGE;
  const mirror = (x: number): number => (side === 'left' ? x : FACE_WIDTH - x);
  // The number stands at 77 from the clock's end for the large clocks, and is kept midway between the rows and the clock for the small one.
  const between = (FACE_WIDTH - MARGIN - ROWS_WIDTH + clock.cx + clock.diameter / 2) / 2;
  const numberCx = mirror(dial === 'original' ? between : NUMBER_CX);
  return {
    rowsX: side === 'left' ? FACE_WIDTH - MARGIN - ROWS_WIDTH : MARGIN,
    clock: { cx: mirror(clock.cx), cy: FACE_HEIGHT / 2, diameter: clock.diameter },
    platform: { cx: numberCx, legendX: numberCx - 10, baseline: 58.6 },
    plateX: mirror(PLATE_X),
  };
}
