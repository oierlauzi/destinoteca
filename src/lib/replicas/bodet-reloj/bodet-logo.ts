import { h, type VNode } from '../../hardware';

/*
 * Bodet's wordmark, without the «TRÉMENTINES 1868» line under it: the
 * letters built of long horizontal bars and slanted uprights, the B's
 * lower bar running out to the left. Traced from the company's artwork
 * (776 x 119); on the clocks it is printed in light grey, bottom right of
 * the glass.
 */
const WORD =
  'M32.6,1 235,0.7 235.2,2 224.5,43 223,44.3 197.8,59 198,60.1 216.4,70 210.7,94 212,94.5 242,94.5 242.9,94 261.7,27 263,25 509,25 510,24.8 510.5,24 517,1.6 540,1.5 540.5,2 540.4,3 516.8,92 516.4,94 517,94.5 546,94.5 547.5,94 565.8,26 567,24.7 685.1,25 671.3,79 670,80.7 575,80.8 571.7,92 571.3,94 572,94.5 698,94.5 699.2,93 722.8,6 724.5,1 747.6,1 747.2,4 741.6,22 741.1,24 742,24.7 774,24.7 774.5,26 769.2,47 768,48.5 736,48.5 735.4,49 722.8,92 722.4,94 723,94.5 755,94.5 756,94.9 750.3,116 749,117.5 391,117.5 390.5,117 390.6,116 408.3,51 408.6,49 408,48.5 374,48.5 373.4,49 355.3,117 354,117.5 1,117.5 0.3,117 0.7,115 5.8,97 7,94.5 39,94.5 40.3,94 58.2,25 27,24.7 26.3,24 26.7,22ZM80.8,26 82,25 205,25 205.5,26 204.8,28 203,29.3 173,47.4 170,48.5 76,48.5 75.1,48ZM279,49 280,48.5 350,48.8 338.2,94 337,94.5 267,94.5 266.1,94ZM432.6,49 434,48.5 503,48.5 503.9,49 491.8,94 491,94.5 420,94.4 419.6,94ZM583.5,49 655,48.7 655.4,50 652.1,62 651,62.3 581,62.3 579.7,62 579.7,61ZM69.4,72 70,71.3 168,71.4 190.4,83 188.2,92 187,94.5 64,94.5 62.9,94Z';

const ART = { width: 776, height: 119 };

/** The wordmark with its top-left corner at (x, y), `height` tall. */
export function bodetLogo(x: number, y: number, height: number, color: string): VNode {
  const scale = height / ART.height;
  return h('g', { transform: `translate(${x},${y}) scale(${scale})` }, [h('path', { d: WORD, fill: color, 'fill-rule': 'evenodd' })]);
}

/** How wide the wordmark is at this height. */
export const bodetLogoWidth = (height: number): number => (ART.width * height) / ART.height;
