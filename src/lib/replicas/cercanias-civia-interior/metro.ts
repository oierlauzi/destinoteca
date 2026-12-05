import { h, type VNode } from '../../hardware/svg';

/** Vector tracing of Metro's official artwork, including the lettering.
 * Reference: https://www.metromadrid.es/sites/default/files/logos/1200x750LogoMetro.png
 * The reference raster is not part of the repository.
 */
export function metro(cx: number, cy: number): VNode {
  return h('g', { transform: `translate(${cx - 18} ${cy - 11.25}) scale(.3)` }, [
    h('path', { d: 'M60 1.6 120 37.5 60 73.4 0 37.5Z', fill: '#e4002b' }),
    h('path', { d: 'M60 16 96 37.5 60 59 24 37.5Z', fill: '#fff' }),
    h('path', { d: 'M31.6 26.3H88.4V48.7H31.6Z', fill: '#124781' }),
    h('path', { fill: '#fff', 'fill-rule': 'evenodd', d: [
      'M36.1 43.5V30.8H40L43 39.5 45.8 30.8H49.8V43.5H47.1V34.5L44 43.5H41.8L38.7 34.5V43.5Z',
      'M60.2 39.5H53.6Q53.8 42 55.8 42Q57.2 42 57.8 40.7H60.1Q59.2 43.8 55.7 43.8Q51 43.8 51 39Q51 34 55.7 34Q60.5 34 60.2 39.5ZM53.6 37.9H57.7Q57.5 35.9 55.7 35.9Q53.9 35.9 53.6 37.9Z',
      'M62.4 31.5H64.9V34.3H66.8V36H64.9V40.8Q64.9 41.8 66.8 41.5V43.5Q62.4 44 62.4 41V36H60.9V34.3H62.4Z',
      'M68.3 34.3H70.7V36Q71.8 34 74.3 34.1V36.5Q70.9 36 70.9 39V43.5H68.3Z',
      'M79.4 34Q84.2 34 84.2 38.9Q84.2 43.8 79.4 43.8Q74.6 43.8 74.6 38.9Q74.6 34 79.4 34ZM79.4 36Q77.1 36 77.1 38.9Q77.1 41.8 79.4 41.8Q81.7 41.8 81.7 38.9Q81.7 36 79.4 36Z',
    ].join(' ') }),
  ]);
}
