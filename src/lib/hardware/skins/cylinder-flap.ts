import type { DotSkin } from '../dot-matrix';
import { h, num, type VNode } from '../svg';

export interface CylinderFlapLook {
  /** The coloured half of the cylinder. */
  lit: string;
  /** The black half. */
  unlit: string;
}

/**
 * A flip-dot that is a short cylinder lying across the pitch rather than a
 * disc: half black and half coloured, turned half a revolution to show one
 * or the other, as on the Velec modules of Lisbon's suburban lines.
 *
 * Seen from the front it is a bar with rounded ends, nearly as wide as the
 * pitch and a little more than half as tall, so that the cylinders of a row
 * read as one rod notched into dots. Light catches its upper edge: a pale
 * band on the coloured face, a grey sheen on the black one.
 */
export function cylinderFlap(): DotSkin<CylinderFlapLook> {
  const WIDTH = 0.88;
  const HEIGHT = 0.66;
  const paint = (elements: SVGElement[], on: boolean, look: CylinderFlapLook): void => {
    const [body, sheen] = elements;
    body?.setAttribute('fill', on ? look.lit : look.unlit);
    sheen?.setAttribute('fill', on ? '#fffbd0' : '#9a9a92');
    sheen?.setAttribute('fill-opacity', on ? '0.5' : '0.28');
  };
  return {
    draw(x0: number, y0: number, pitch: number, on: boolean, look: CylinderFlapLook): VNode[] {
      const w = pitch * WIDTH;
      const t = pitch * HEIGHT;
      const x = x0 + (pitch - w) / 2;
      const y = y0 + (pitch - t) / 2;
      return [
        h('rect', { x: num(x), y: num(y), width: num(w), height: num(t), rx: num(t * 0.42), fill: on ? look.lit : look.unlit }),
        h('rect', {
          x: num(x + w * 0.12), y: num(y + t * 0.14), width: num(w * 0.76), height: num(t * 0.2), rx: num(t * 0.1),
          fill: on ? '#fffbd0' : '#9a9a92', 'fill-opacity': on ? '0.5' : '0.28',
        }),
      ];
    },
    update: paint,
    visible: () => true,
  };
}
