import type { ReplicaDef } from '../types';
export const aesysVallecas: ReplicaDef = {
  id: 'aesys-vallecas', viewBox: { width: 800, height: 236 },
  reads: ['services'], needs: { services: 1, calls: true },
  options: { fields: [
    { type: 'switch', key: 'deadPixels', label: 'pageib.opt.deadPixels', controls: ['deadOn', 'deadOff'], on: { deadOn: 1, deadOff: 2 } },
    { key: 'deadOn', urlKey: 'deadon', type: 'range', label: 'pageib.opt.deadOn', default: 0, min: 0, max: 20, step: 0.5, unit: '%' },
    { key: 'deadOff', urlKey: 'deadoff', type: 'range', label: 'pageib.opt.deadOff', default: 0, min: 0, max: 20, step: 0.5, unit: '%' },
    { key: 'deadRows', urlKey: 'deadrows', type: 'range', label: 'vallecas.deadRows', help: 'vallecas.lineDefects.help', default: 0, min: 0, max: 10, step: 1 },
    { key: 'deadColumns', urlKey: 'deadcols', type: 'range', label: 'vallecas.deadColumns', default: 0, min: 0, max: 10, step: 1 },
    { key: 'deadSeed', urlKey: 'deadseed', type: 'number', label: 'pageib.opt.deadSeed', default: 1, min: 0, max: 0xffffffff, hidden: true, shuffle: true },
  ] },
  frame: { fields: [
    { key: 'line', urlKey: 'linea', type: 'text', label: 'vallecas.line', default: 'C7', maxLength: 8 },
    { key: 'destination', urlKey: 'destino', type: 'text', label: 'vallecas.destination', default: 'Chamartín-Príncipe Pío', maxLength: 160 },
    { key: 'minutes', urlKey: 'min', type: 'text', label: 'vallecas.minutes', default: '8', maxLength: 4 },
    { key: 'stops', urlKey: 'paradas', type: 'text', label: 'vallecas.stops', default: 'El Pozo, Asamblea de Madrid - Entrevías, Atocha, Recoletos, Nuevos Ministerios, Chamartín', maxLength: 2000 },
  ] },
  sourceDefaults: { adif: { station: '70005' } },
  selection: () => ({ events: 'departures', platforms: 'one', portions: 'merge', sortBy: 'expected', keepAfterMs: 0,
    includeCancelled: false, window: { size: 1, mode: 'top', dwellMs: 0 } }),
  load: async () => (await import('./index')).default,
};
