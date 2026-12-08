import type { ParamSchema } from '../../params';
import type { SourceDef } from '../types';

export const madridConfig: ParamSchema = { fields: [
  { key: 'routeMode', urlKey: 'recorrido', type: 'select', label: 'madrid.routeMode', help: 'madrid.route.help', default: 'manual', choices: [
    { value: 'line', label: 'madrid.route.line' }, { value: 'manual', label: 'madrid.manual' },
  ] },
  { key: 'routeLine', urlKey: 'ruta', type: 'select', label: 'madrid.routeLine', default: 'C-7', literal: true, choices: ['C-1', 'C-2', 'C-3', 'C-4a', 'C-4b', 'C-5', 'C-7', 'C-8a', 'C-8b', 'C-9', 'C-10'].map(value => ({ value, label: value })), resets: ['from', 'to'] },
  { key: 'from', urlKey: 'desde', type: 'lookup', lookup: 'from', label: 'madrid.from', default: 'auto' },
  { key: 'to', urlKey: 'hasta', type: 'lookup', lookup: 'to', label: 'madrid.to', default: 'auto' },
  { key: 'clockMode', urlKey: 'reloj', type: 'select', label: 'madrid.clockMode', default: 'live', choices: [
    { value: 'live', label: 'madrid.clock.live' }, { value: 'manual', label: 'madrid.manual' },
  ] },
  { key: 'time', urlKey: 'hora', type: 'text', label: 'madrid.time', help: 'madrid.time.help', default: '20:32', maxLength: 5 },
  { key: 'weatherMode', urlKey: 'clima', type: 'select', label: 'madrid.weatherMode', default: 'live', choices: [
    { value: 'live', label: 'madrid.weather.live' }, { value: 'manual', label: 'madrid.manual' },
  ] },
  { key: 'temperature', urlKey: 'grados', type: 'number', label: 'madrid.temperature', help: 'madrid.temperature.help', default: 19, min: -50, max: 60, step: 0.1, unit: '°C' },
  { key: 'line', urlKey: 'linea', type: 'text', label: 'madrid.line', default: '', maxLength: 8 },
  { key: 'destination', urlKey: 'destino', type: 'text', label: 'madrid.destination', default: '', maxLength: 48 },
  ...[1, 2, 3, 4].flatMap(i => [
    { key: `stop${i}`, urlKey: `parada${i}`, type: 'text' as const, label: `madrid.stop${i}`, default: '', maxLength: 48 },
    { key: `connection${i}`, urlKey: `enlace${i}`, type: 'select' as const, label: `madrid.connection${i}`, default: '', choices: [
      { value: '', label: 'madrid.connection.none' }, { value: 'metro', label: 'madrid.connection.metro' },
      { value: 'cercanias', label: 'madrid.connection.cercanias' }, { value: 'both', label: 'madrid.connection.both' },
    ] },
  ]),
] };

export const madridWeatherDef: SourceDef = {
  id: 'madrid-weather', label: 'madrid.label', description: 'madrid.description', kind: 'live',
  // Offered for weather; the editable route and clock accompany it. Displays
  // without a temperature field should keep their existing source choices.
  provides: ['temperature'], config: madridConfig, credit: 'madrid.credit',
  load: async () => await import('./index'),
};
