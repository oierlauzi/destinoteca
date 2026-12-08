import { h, type VNode } from '../../hardware';

/*
 * Velec's wordmark as it is printed on the face of the signs, bottom right:
 * «VÉLEC» in square capitals, the accent a long bar rising to the right over
 * «ÉLE», and the middle bars of both Es slanted to match it. Accent and bars
 * are split lengthwise by a dark line. No artwork of the company has been
 * found: it is drawn by hand from the sign at Rossio (photograph Rossio 6,
 * 2026), in units of that photograph's pixels.
 */
const WORD =
  'M0,26 7.5,26 10.5,46 13.5,26 21,26 13.5,57.5 7.5,57.5ZM22,26 39,26 39,32.5 29,32.5 29,38.81 38,35.48 38,38.08 22,44ZM22,45 38,39.08 38,41.68 29,45.01 29,50.5 39,50.5 39,57.5 22,57.5ZM40,26 47,26 47,50.5 56,50.5 56,57.5 40,57.5ZM57,26 74,26 74,32.5 64,32.5 64,38.81 73,35.48 73,38.08 57,44ZM57,45 73,39.08 73,41.68 64,45.01 64,50.5 74,50.5 74,57.5 57,57.5ZM21.5,19 73,0.3 73,2.8 21.5,21.5ZM21.5,22.5 73,3.8 73,6.3 21.5,25ZM94.99,32.28A10.5,16.2 0 1 0 94.99,51.32L90.22,48.49A5.0,10.0 0 1 1 90.22,35.11Z';

const ART = { width: 97, height: 57.5 };

/** The wordmark with its top-left corner at (x, y), `height` tall. */
export function velecLogo(x: number, y: number, height: number, color: string): VNode {
  const scale = height / ART.height;
  return h('g', { transform: `translate(${x},${y}) scale(${scale})` }, [h('path', { d: WORD, fill: color, 'fill-rule': 'evenodd' })]);
}

/** How wide the wordmark is at this height. */
export const velecLogoWidth = (height: number): number => (ART.width * height) / ART.height;
