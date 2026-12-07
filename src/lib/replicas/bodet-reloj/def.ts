import type { SelectionPolicy } from '../../model';
import type { ParamSchema } from '../../params';
import { lightField } from '../light';
import type { ReplicaDef } from '../types';
import { HOUSING } from './geometry';

/**
 * Bodet's digital clock on the platforms of Lisboa-Rossio: hours, minutes
 * and seconds in six slightly leaning flip-segment digits, the two of the
 * seconds smaller, with no colon between them, in a black face with a
 * silver rim. One face of it.
 *
 * Like any clock it needs no trains, only the time, so it agrees with the
 * boards on the same page and can be set by hand in the manual source.
 */
export interface BodetRelojFrame {
  /** Station time, ms since the epoch. */
  time?: number;
  /** The station's time zone. */
  zone?: string;
  [key: string]: unknown;
}

export interface BodetRelojOptions {
  /** Whether the segments turn over when they change, or simply change. */
  animate: boolean;
  /** The glow of the fluorescent tube under the digits. */
  light: boolean;
  [key: string]: unknown;
}

export const optionsSchema: ParamSchema = {
  fields: [
    { key: 'animate', urlKey: 'anim', type: 'boolean', label: 'bodet.reloj.opt.animate', help: 'bodet.reloj.opt.animate.help', default: true },
    lightField(true),
  ],
};

/** A clock reads no trains; the policy only has to exist. */
const selection: SelectionPolicy = {
  events: 'departures',
  platforms: 'any',
  portions: 'merge',
  sortBy: 'expected',
  keepAfterMs: 0,
  includeCancelled: false,
  window: { size: 1, mode: 'top', dwellMs: 0 },
};

export const bodetReloj: ReplicaDef = {
  id: 'bodet-reloj',
  viewBox: { width: HOUSING.width, height: HOUSING.height },
  reads: ['time'],
  needs: { services: 0, calls: false },
  options: optionsSchema,
  // Portuguese time, which the clocks keep.
  sourceDefaults: { device: { zone: 'Europe/Lisbon' } },
  selection: () => selection,
  load: async () => (await import('./index')).default,
};
