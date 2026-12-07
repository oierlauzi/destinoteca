import { DIGIT } from './geometry';

/**
 * The seven segments, a (top) to g (middle) in the usual order, and which
 * of them each digit turns to its yellow face.
 *
 * The digits on photographs at Rossio (2026) show 0, 2 to 8; 1 and 9 are
 * drawn to match. The 6 has its top segment, and the 9 is drawn with its
 * bottom one to keep the pair alike; the 7 has three segments.
 */
export const SEGMENTS = ['a', 'b', 'c', 'd', 'e', 'f', 'g'] as const;
export type Segment = (typeof SEGMENTS)[number];

const SEEN: Record<string, string> = {
  '0': 'abcdef',
  '2': 'abdeg',
  '3': 'abcdg',
  '4': 'bcfg',
  '5': 'acdfg',
  '6': 'acdefg',
  '7': 'abc',
  '8': 'abcdefg',
};
const RECONSTRUCTED: Record<string, string> = {
  '1': 'bc',
  '9': 'abcdfg',
};

export const BODET_SEEN: readonly string[] = Object.keys(SEEN);
export const BODET_RECONSTRUCTED: readonly string[] = Object.keys(RECONSTRUCTED);

const MASKS: Record<string, string> = { ...SEEN, ...RECONSTRUCTED };

/** The segments a character shows; none for a blank or anything else. */
export const segmentsOf = (char: string): ReadonlySet<Segment> => new Set(Array.from(MASKS[char] ?? '') as Segment[]);

/** Whether the segment runs across (a, g, d) or up and down: it turns over about its long axis. */
export const across = (segment: Segment): boolean => segment === 'a' || segment === 'g' || segment === 'd';

/**
 * A segment's outline in an upright digit DIGIT.width x DIGIT.height, top-left
 * at the origin: bars with their ends cut at 45 degrees where they meet, the
 * middle one pointed at both ends, the uprights pointed towards the middle.
 */
export function outline(segment: Segment): [number, number][] {
  const { width: w, height: hgt, thickness: t, gap: g } = DIGIT;
  const m = hgt / 2;
  const upright = (x: number, y0: number, y1: number, inner: number): [number, number][] =>
    // x is the outer edge, inner the direction towards the digit's inside (+1 or -1).
    [
      [x, y0 + g],
      [x + inner * t, y0 + t + g],
      [x + inner * t, y1 - t / 2 - g],
      [x + (inner * t) / 2, y1 - g],
      [x, y1 - t / 2 - g],
    ];
  const flip = (points: [number, number][]): [number, number][] => points.map(([x, y]) => [x, hgt - y]);
  switch (segment) {
    case 'a':
      return [[g, 0], [w - g, 0], [w - t - g, t], [t + g, t]];
    case 'd':
      return [[g, hgt], [w - g, hgt], [w - t - g, hgt - t], [t + g, hgt - t]];
    case 'g':
      return [[t / 2 + g, m], [t + g, m - t / 2], [w - t - g, m - t / 2], [w - t / 2 - g, m], [w - t - g, m + t / 2], [t + g, m + t / 2]];
    case 'f':
      return upright(0, 0, m, 1);
    case 'b':
      return upright(w, 0, m, -1);
    case 'e':
      return flip(upright(0, 0, m, 1));
    case 'c':
      return flip(upright(w, 0, m, -1));
  }
}
