/**
 * The Velec platform sign of Lisbon's suburban lines, measured on
 * photographs: Rossio 6 (Lisboa-Rossio, 2026), taken square to the face, for
 * the box, the window, the screen and the badge; Sintra 10 and Rossio 6 at
 * full size for the modules; Sintra 4 and 5 for the screen's text.
 *
 * The unit is the pitch of the flip-dots, the distance between the centres
 * of two neighbouring cylinders, which is the same across and down. These
 * are proportions read from photographs, not measured sizes.
 */

/** The black face of the box. */
export const FACE = { width: 205.3, height: 60.4 };

/** The flip-dot window, from the face's top-left corner. */
export const WINDOW = { x: 13.5, y: 9.9, width: 102.3, height: 43 };

/**
 * The character modules: a dark tile with five cylinders across and seven
 * down, a little wider than the dots and with most of a row of space above
 * and below them, standing proud of the window's back. One every 6.87
 * pitches along a row.
 */
export const MODULE = { width: 5.15, height: 8.5, step: 6.87 };
/** From the tile's top-left corner to the top-left of its first dot's square. */
export const MODULE_INSET = { x: (5.15 - 5) / 2, y: (8.5 - 7) / 2 };

/** From the window's top-left corner. */
export const LAYOUT = {
  /** The left of the first module of both rows. */
  left: 4.8,
  /** The time row's modules, which stand in the destination row's columns 0, 1, 3 and 4. */
  timeTop: 11.2,
  timeColumns: [0, 1, 3, 4],
  /** The destination row: fourteen modules. */
  destinationTop: 27.8,
  destinationCells: 14,
  /** The printed legends, capital height and the left of their first letter. */
  legend: { cap: 5.2, left: 5.4, horaTop: 4.6 },
  /**
   * «DESTINO», a little smaller than «HORA», its baseline over a margin
   * above the destination row.
   */
  destino: { cap: 4.6, width: 19.5, baseline: 25.9 },
  /** A lower-case «h» between the hours and the minutes, centred in column 2. */
  h: { height: 3.8, baseline: 11.2 + 6.8 },
  /**
   * The platform number, a rounded box printed in the legends' lime above
   * the right end of the destination row, ending where it ends.
   */
  plate: { right: 4.8 + 13 * 6.87 + 5.15, top: 4.8, width: 22.6, height: 21.4, radius: 2.4, stroke: 1.3, digit: 15.8 },
  /** Three dark strips along the bottom of the window. */
  strips: { top: 40.6, height: 2.1, spans: [[3.3, 33.6], [35.4, 68.4], [70.3, 100.8]] as const },
  /** The fluorescent tube in the top of the window lights a band of it. */
  light: 3.5,
} as const;

const SERVICE_LEFT = LAYOUT.left + 6.72 * MODULE.step;
/** The right edge of the destination row's last module. */
const DESTINATION_RIGHT = LAYOUT.left + 13 * MODULE.step + MODULE.width;

/**
 * The signs of the Azambuja line, with a field for the kind of train: the
 * same window without the «HORA» legend or the platform plate; a colon of
 * vinyl between hours and minutes, and to the right of the time eight
 * modules set a little closer together (Moscavide, Google Maps).
 */
export const SERVICE = {
  /**
   * The colon: two squares of the legends' vinyl, stuck on the window's back
   * where the third column's module would be, centred in it; no module behind
   * them. Their side, and the height of their centres counted in rows of dots
   * from the centre of the time modules' top row (Moscavide; Vila Franca de
   * Xira shows the same).
   */
  colon: { side: 1.65, rows: [1.4, 4.9] },
  /**
   * The eight modules of the field, a little closer together than the
   * destination's: they start 6.72 module steps from the first column and
   * end where the destination row ends (Moscavide).
   */
  left: SERVICE_LEFT,
  cells: 8,
  step: (DESTINATION_RIGHT - SERVICE_LEFT - MODULE.width) / 7,
} as const;

/** The screen's bezel: an opening in the face, and the tube's face inside it. */
export const SCREEN = {
  x: 135.4,
  y: 10.3,
  width: 55.2,
  height: 42.3,
  /** The tube inside the opening, inset from it. */
  inset: { x: 1.2, top: 1.1, bottom: 0.5 },
  corner: 4.8,
  /** How far the tube's edges bow out between the corners. */
  bulge: 0.6,
} as const;

/**
 * The text grid of the monochrome screen, in the tube's own proportions:
 * 24 characters across and eight rows, starting 8.2 % in from the tube's
 * left edge; a character 1/31.2 of the tube wide, a row 2.06 characters
 * tall, the capitals 1.73 characters tall (Sintra 4). The idle message
 * stands on two lines of its own (Sintra 5).
 */
export const GRID = {
  cols: 24,
  rows: 8,
  left: 0.082,
  top: 0.15,
  cellsAcross: 31.2,
  rowStep: 2.06,
  cap: 1.73,
  /** The small «COMB.SEGUINTE:» and «H:»: half a cell wide, a little more than half as tall. */
  small: { width: 0.5, height: 0.58 },
  idle: { left: 1, tops: [0.395, 0.54] },
} as const;

/** The makers' badges, bottom right of the face, right under the screen. */
export const BADGE = {
  velec: { right: 1.7, bottom: 1.7, height: 3.2 },
  /** SAGEM's is a small dark plate with the logo in white (Sintra 5). */
  sagem: { right: 1.7, bottom: 2.8, width: 9.2, height: 3.6 },
} as const;
