import type { ParamSchema } from '../../params';
import type { ReplicaDef } from '../types';

export const optionsSchema: ParamSchema = { fields: [
  { key: 'unit', urlKey: 'unidad', type: 'text', label: 'civia.unit', default: 'CIVIA 052', maxLength: 20 },
  { key: 'temperature', urlKey: 'temperatura', type: 'text', label: 'civia.temperature', help: 'civia.temperature.help', default: '', maxLength: 8 },
] };
export const frameSchema: ParamSchema = { fields: [
  { key: 'continues', urlKey: 'continua', type: 'boolean', label: 'civia.continues', default: false },
  { key: 'line', urlKey: 'linea', type: 'text', label: 'civia.line', default: 'C-7', maxLength: 8 },
  { key: 'destination', urlKey: 'destino', type: 'text', label: 'civia.destination', default: 'CHAMARTÍN', maxLength: 48 },
  { key: 'time', urlKey: 'hora', type: 'text', label: 'civia.time', default: '20:32', maxLength: 5 },
  ...['ATOCHA', 'RECOLETOS', 'NUEVOS MINISTERIOS', 'CHAMARTÍN'].map((name, i) => ({
    key: `stop${i + 1}`, urlKey: `parada${i + 1}`, type: 'text' as const, label: `civia.stop${i + 1}`, default: name, maxLength: 48,
  })),
  ...[1, 2, 3, 4].map(i => ({
    key: `connection${i}`, urlKey: `enlace${i}`, type: 'select' as const, label: `civia.connection${i}`,
    default: i === 2 ? '' : 'both', choices: [
      { value: '', label: 'civia.connection.none' }, { value: 'metro', label: 'civia.connection.metro' },
      { value: 'cercanias', label: 'civia.connection.cercanias' }, { value: 'both', label: 'civia.connection.both' },
    ],
  })),
] };
export const civiaInterior: ReplicaDef = {
  id: 'cercanias-civia-interior', viewBox: { width: 800, height: 640 },
  reads: ['services', 'time', 'temperature'], needs: { services: 1, calls: true },
  options: optionsSchema, frame: frameSchema,
  sourceDefaults: { 'madrid-weather': {
    line: 'C-7', destination: 'CHAMARTÍN', stop1: 'ATOCHA', stop2: 'RECOLETOS', stop3: 'NUEVOS MINISTERIOS', stop4: 'CHAMARTÍN',
    connection1: 'both', connection2: '', connection3: 'both', connection4: 'both',
  } },
  selection: () => ({ events: 'departures', platforms: 'any', portions: 'merge', sortBy: 'scheduled', keepAfterMs: 30000,
    includeCancelled: false, window: { size: 1, mode: 'top', dwellMs: 0 } }),
  load: async () => (await import('./index')).default,
};
