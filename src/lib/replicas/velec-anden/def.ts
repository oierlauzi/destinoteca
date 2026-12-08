import type { SelectionPolicy } from '../../model';
import type { ParamSchema } from '../../params';
import { lightField } from '../light';
import type { ReplicaDef } from '../types';
import { FACE } from './geometry';

/**
 * The platform signs of Lisbon's suburban lines, of the late 1990s: a
 * black box with a window of flip-dot character modules on the left (the
 * time and the destination of the next train) and a screen on the right
 * listing where it calls.
 *
 * Two layouts, one replica each:
 *
 * - `anden`, as on the Sintra line and the Fertagus stations: «HORA» and
 *   «DESTINO» printed on the window, the time written «9h01», a printed
 *   platform number, and a yellow-green monochrome screen with fourteen
 *   stops in two columns and, under them, the train after this one.
 * - `servicio`, as on the Azambuja line: the time written «9:08» followed by
 *   a field of eight modules for the kind of train («SUBURB»), no platform
 *   number, and a colour screen headed «PARAGENS:».
 */
export type VelecLayout = 'anden' | 'servicio';

export interface VelecFrame {
  /** Departure time, «HH:MM». */
  time: string;
  destination: string;
  /** The stops, separated by commas, in the order the train calls at them. */
  stops: string;
  /** The train after this one from the same platform: where it goes, and when. */
  next: string;
  nextTime: string;
  /**
   * When set, no train is announced: the modules are blank and the screen
   * says when the next one leaves, «PROXIMO SERVICO NESTA LINHA AS 21:06».
   */
  idle: string;
  /** The kind of train, in the `servicio` layout. */
  service?: string;
  /** What the colour screen's bottom bar says after «Observações :». */
  remarks?: string;
  [key: string]: unknown;
}

export interface VelecOptions {
  /** Whose badge the face carries. */
  brand: 'velec' | 'sagem' | 'none';
  /** The printed platform number; empty for none. */
  platform: string;
  animate: boolean;
  /** Draw the screen as a glowing tube; without it, flat. */
  crt: boolean;
  /** The glow of the fluorescent tube at the top of the window. */
  light: boolean;
  [key: string]: unknown;
}

const brandField = (fallback: VelecOptions['brand']): ParamSchema['fields'][number] => ({
  key: 'brand', urlKey: 'marca', type: 'select', label: 'velec.opt.brand', help: 'velec.opt.brand.help', default: fallback,
  choices: [
    { value: 'velec', label: 'velec.brand.velec' },
    { value: 'sagem', label: 'velec.brand.sagem' },
    { value: 'none', label: 'velec.brand.none' },
  ],
});

const common = [
  { key: 'animate', urlKey: 'anim', type: 'boolean', label: 'velec.opt.animate', help: 'velec.opt.animate.help', default: true },
  { key: 'crt', urlKey: 'crt', type: 'boolean', label: 'velec.opt.crt', help: 'velec.opt.crt.help', default: true },
  lightField(false),
] as const;

export const optionsSchema = (layout: VelecLayout): ParamSchema => ({
  fields:
    layout === 'anden'
      ? [
          brandField('velec'),
          { key: 'platform', urlKey: 'anden', type: 'text', label: 'velec.opt.platform', help: 'velec.opt.platform.help', default: '3', maxLength: 2 },
          ...common,
        ]
      : // The badge of these units could not be read in any photograph.
        [brandField('none'), ...common],
});

export const frameSchema = (layout: VelecLayout): ParamSchema => ({
  fields: [
    { key: 'time', urlKey: 'hora', type: 'text', label: 'velec.frame.time', default: '9:01', maxLength: 5 },
    ...(layout === 'servicio' ? [{ key: 'service', urlKey: 'servicio', type: 'text' as const, label: 'velec.frame.service', default: 'SUBURB', maxLength: 8 }] : []),
    { key: 'destination', urlKey: 'destino', type: 'text', label: 'velec.frame.destination', default: 'SINTRA', maxLength: 14 },
    {
      key: 'stops', urlKey: 'paradas', type: 'text', label: 'velec.frame.stops', help: 'velec.frame.stops.help', maxLength: 200,
      default: 'Campolide, Benfica, S.Cr.-Dama, Reboleira, Amadora, Queluz-Belas, Monte Abraão, Massamá, Agualv-Cac, Rio de Mouro, Mercês, Algueirão, Port.Sintr',
    },
    ...(layout === 'anden'
      ? [
          { key: 'next', urlKey: 'siguiente', type: 'text' as const, label: 'velec.frame.next', default: 'Meleças', maxLength: 14 },
          { key: 'nextTime', urlKey: 'hsig', type: 'text' as const, label: 'velec.frame.nextTime', default: '9:16', maxLength: 5 },
          { key: 'idle', urlKey: 'proximo', type: 'text' as const, label: 'velec.frame.idle', help: 'velec.frame.idle.help', default: '', maxLength: 5 },
        ]
      : [{ key: 'remarks', urlKey: 'obs', type: 'text' as const, label: 'velec.frame.remarks', default: 'PARTIDA', maxLength: 16 }]),
  ],
});

/** One platform: the next train to leave it and, for the line under the stops, the one after. */
const selection = (layout: VelecLayout): SelectionPolicy => ({
  events: 'departures',
  platforms: 'one',
  portions: 'merge',
  sortBy: 'scheduled',
  keepAfterMs: 30_000,
  includeCancelled: false,
  window: { size: layout === 'anden' ? 2 : 1, mode: 'top', dwellMs: 0 },
});

function velecAnden(layout: VelecLayout): ReplicaDef {
  const policy = selection(layout);
  return {
    id: layout === 'anden' ? 'velec-anden' : 'velec-anden-servicio',
    viewBox: { width: FACE.width, height: FACE.height },
    reads: ['services'],
    needs: { services: layout === 'anden' ? 2 : 1, calls: true },
    options: optionsSchema(layout),
    frame: frameSchema(layout),
    sourceDefaults: { demo: { network: layout === 'anden' ? 'lisboa-sintra' : 'lisboa-azambuja' } },
    selection: () => policy,
    load: async () => (layout === 'anden' ? (await import('./index')).default : (await import('./servicio')).default),
  };
}

export const velecAndenDef = velecAnden('anden');
export const velecAndenServicioDef = velecAnden('servicio');
