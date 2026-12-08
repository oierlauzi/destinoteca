/**
 * Bodet's flip-segment clock as hung at Lisboa-Rossio, measured on a
 * photograph taken square to its face (Rossio 2, 2026). The unit is a tenth
 * of the height of an hour digit. These are proportions read from a
 * photograph, not measured sizes.
 */

/** The housing, silver rim included, with its rounded corners. */
export const HOUSING = { width: 74.7, height: 18.6, radius: 2.9, rim: 0.9 };

/**
 * The digits: the hours' and minutes' ten units tall, the seconds' two
 * thirds of that, all standing on the same line. Each is a box this wide
 * leaned to the right by `slant` of its height, with segments this thick.
 */
export const DIGIT = { height: 10, width: 5.65, thickness: 1.25, gap: 0.14, slant: 0.13 };
export const SECONDS_SCALE = 0.67;
/** Where the digits stand: the line under them, from the housing's top. */
export const BASELINE = 13.53;

/** Each digit's centre across, at half its height: hours, minutes, seconds. */
export const CENTRES = [11.95, 21.06, 35.18, 44.31, 56.19, 62.31] as const;

/** The dark recess each digit turns in, this much bigger than the digit all round. */
export const CELL_PAD = 0.22;

/** The lighter plate the digits' modules are mounted on. */
export const TRAY = { x: 7.95, y: 3.06, width: 57.65, height: 11.05 };

/**
 * The seams on the plate, by where they cross its mid-height. Those between
 * the digits stand upright; the one where the minutes' panel ends leans at
 * the digits' slant, as the plate's two ends do.
 */
export const SEAMS = [
  { x: 16.2, leans: false },
  { x: 25.4, leans: false },
  { x: 30.8, leans: false },
  { x: 47.7, leans: true },
  { x: 53.4, leans: false },
] as const;

/** «Bodet», bottom right, under the seconds. */
export const WORDMARK = { x: 53.25, y: 14.6, height: 2 };
