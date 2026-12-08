import { describe, it, expect } from 'vitest';
import { ROUTES, lookups, routeSelection, routeService } from '../src/lib/sources/madrid-weather/routes';
import { snapshot } from '../src/lib/sources/madrid-weather';
import { present, renderToString } from '../src/lib/replicas/cercanias-civia-interior';
import { defaults } from '../src/lib/params';
import { civiaInterior } from '../src/lib/replicas/cercanias-civia-interior/def';
import { readConfig, writeConfig } from '../src/lib/player/config';
import type { View } from '../src/lib/model';

const view = (values: Record<string, unknown>) => ({ now: 0, timeZone: 'Europe/Madrid', services: [routeService(values)] }) as View;
describe('Madrid route simulation', () => {
  it('orders a selected trip in either direction and stops at the chosen destination', () => {
    const trip = { routeLine: 'C-7', from: 'atocha', to: 'chamartin' };
    expect(routeService(trip).callsAfter?.map(call => call.place.name)).toEqual(['Atocha', 'Recoletos', 'Nuevos Ministerios', 'Chamartín']);
    expect(routeService({ ...trip, from: trip.to, to: trip.from }).callsAfter?.map(call => call.place.name)).toEqual(['Chamartín', 'Nuevos Ministerios', 'Recoletos', 'Atocha']);
    expect(routeService({ ...trip, to: 'atocha' }).callsAfter).toHaveLength(1);
  });
  it('shows a dashed route segment before the final station when intermediate stops do not fit', () => {
    const config = { routeLine: 'C-2', from: 'atocha', to: 'guadalajara' };
    const frame = present(view(config));
    expect(frame).toMatchObject({ destination: 'Guadalajara', stop1: 'Atocha', stop4: 'Guadalajara', continues: true });
    const drawing = renderToString(frame, defaults(civiaInterior.options));
    expect(drawing).not.toContain('…');
    expect(drawing).toContain('stroke-dasharray="5 5"');
    expect(drawing).toContain('M106 434 V500');
    expect(drawing).toContain('V434');
    expect(renderToString(present(view({ routeLine: 'C-7', from: 'atocha', to: 'chamartin' })), defaults(civiaInterior.options))).not.toContain('stroke-dasharray');
    const advanced = present(view({ ...config, from: 'vallecas' }));
    expect(advanced).toMatchObject({ stop1: 'Vallecas', stop2: 'Santa Eugenia' });
    const ending = present(view({ ...config, from: 'azuqueca' }));
    expect(ending).toMatchObject({ stop1: 'Azuqueca', stop2: 'Guadalajara', stop3: '', continues: false });
  });
  it('limits station search to the chosen line and tolerates old or invalid station URLs', () => {
    expect(lookups.from.search('atocha', 8, { routeLine: 'C-1' })).toEqual([]);
    expect(lookups.from.search('alcala', 8, { routeLine: 'C-7' })[0]?.label).toBe('Alcalá de Henares');
    expect(routeSelection({ routeLine: '__proto__', from: 'nonsense', to: 'unknown' }).line).toBe('C-7');
    expect(routeService({ routeLine: 'C-1', from: 'atocha', to: 'guadalajara' }).callsAfter).toHaveLength(4);
    for (const [line, stations] of Object.entries(ROUTES)) {
      expect(new Set(stations).size).toBe(stations.length);
      expect(routeService({ routeLine: line }).callsAfter?.length).toBeGreaterThan(0);
    }
  });
  it('preserves selected routes in URLs and leaves legacy manual routes intact', () => {
    const initial = readConfig(civiaInterior, new URLSearchParams('source=madrid-weather&recorrido=line&ruta=C-4b&desde=parla&hasta=colmenar-viejo'));
    expect(readConfig(civiaInterior, writeConfig(civiaInterior, initial)).sourceConfig).toEqual(initial.sourceConfig);
    const manual = snapshot({ line: 'X', destination: 'Custom', stop1: 'One' }, 0, undefined);
    expect(manual.services[0]).toMatchObject({ line: { name: 'X' }, callsAfter: [{ place: { name: 'One' } }] });
  });
});
