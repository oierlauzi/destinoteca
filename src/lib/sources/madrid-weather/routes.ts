import type { Lookup, Values } from '../../params';
import type { Call, Service } from '../../model';

/** Ordered routes transcribed from Renfe's January 2025 schematic, consulted
 * 2026-12-05. A simulation snapshot, not current operations or Civia allocation.
 * https://www.renfe.com/content/dam/renfe-viajeros/cercanias/mapas/pdf/Mapa_Madrid_Cercanias.pdf
 * CIVIS expresses and temporary diversions are deliberately not represented. */
const stops = (names: string) => names.split('|');
const centre = stops('Chamartín|Nuevos Ministerios|Recoletos|Atocha');
const east = stops('Asamblea de Madrid-Entrevías|El Pozo|Vallecas|Santa Eugenia|Vicálvaro|Coslada|San Fernando de Henares|Torrejón de Ardoz|Soto del Henares|La Garena|Alcalá de Henares');
const guadalajara = stops('Alcalá de Henares-Universidad|Meco|Azuqueca|Guadalajara');
const northWest = stops('Ramón y Cajal|Mirasierra-Paco de Lucía|Pitis|Pinar de las Rozas|Las Matas|Torrelodones|Galapagar-La Navata|Villalba de Guadarrama');
const west = stops('Príncipe Pío|Aravaca|Pozuelo|El Barrial-Centro Comercial-Pozuelo|Majadahonda|Las Rozas');
const south4 = stops('Parla|Getafe-Sector 3|Getafe-Centro|Las Margaritas|Villaverde Alto|Villaverde Bajo|Atocha|Sol|Nuevos Ministerios|Chamartín|Fuencarral|Universidad-Cantoblanco');
export const ROUTES: Record<string, string[]> = {
  'C-1': stops('Chamartín|Fuente de la Mora|Valdebebas|Aeropuerto-T4'),
  'C-2': [...centre, ...east, ...guadalajara],
  'C-3': stops('Chamartín|Nuevos Ministerios|Sol|Atocha|Villaverde Bajo|San Cristóbal de los Ángeles|San Cristóbal Industrial|El Casar|Getafe-Industrial|Pinto|Valdemoro|Ciempozuelos|Aranjuez'),
  'C-4a': [...south4, ...stops('Universidad Pontificia de Comillas|Valdelasfuentes|Alcobendas-San Sebastián de los Reyes')],
  'C-4b': [...south4, ...stops('El Goloso|Tres Cantos|Colmenar Viejo')],
  'C-5': stops('Móstoles-El Soto|Móstoles|Las Retamas|Alcorcón|San José de Valderas|Cuatro Vientos|Las Águilas|Maestra Justa Freire-Polideportivo Aluche|Aluche|Laguna|Embajadores|Atocha|Méndez Álvaro|Doce de Octubre|Orcasitas|Puente Alcocer|Villaverde Alto|Zarzaquemada|Leganés|Parque Polvoranca|La Serna-Fuenlabrada|Fuenlabrada|Humanes'),
  'C-7': [...west, 'Pitis', 'Mirasierra-Paco de Lucía', 'Ramón y Cajal', ...centre, ...east],
  'C-8a': [...stops('Santa María de la Alameda-Peguerinos|Robledo de Chavela|Zarzalejo|El Escorial|Las Zorreras-Navalquejigo|San Yago'), ...[...northWest].reverse(), ...centre, ...east, ...guadalajara],
  'C-8b': [...stops('Cercedilla|Los Molinos-Guadarrama|Collado Mediano|Alpedrete|Los Negrales'), ...[...northWest].reverse(), ...centre, ...east, ...guadalajara],
  'C-9': stops('Cercedilla|Puerto de Navacerrada|Los Cotos'),
  'C-10': [...centre, ...stops('Méndez Álvaro|Delicias|Pirámides'), ...west, ...northWest.slice(3)],
};
const metro = new Set(stops('Chamartín|Nuevos Ministerios|Atocha|Sol|Mirasierra-Paco de Lucía|Pitis|Príncipe Pío|Aeropuerto-T4|Vallecas|Vicálvaro|Coslada|El Casar|Getafe-Centro|Villaverde Alto|Móstoles|Alcorcón|Cuatro Vientos|Aluche|Laguna|Embajadores|Méndez Álvaro|Delicias|Pirámides|Leganés|Fuenlabrada'));
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const id = (name: string) => fold(name).replace(/[^a-z0-9]+/g, '-');
export function routeSelection(values: Values = {}) {
  const line = Object.hasOwn(ROUTES, String(values.routeLine)) ? String(values.routeLine) : 'C-7';
  const route = ROUTES[line]!;
  const from = route.findIndex(name => id(name) === values.from);
  const start = from >= 0 ? from : Math.max(0, route.indexOf('Atocha'));
  const to = route.findIndex(name => id(name) === values.to);
  const end = to >= 0 ? to : (start === route.length - 1 ? 0 : route.length - 1);
  return { line, route, start, end };
}
export function routeService(values: Values): Service {
  const { line, route, start, end } = routeSelection(values);
  const names = start <= end ? route.slice(start, end + 1) : route.slice(end, start + 1).reverse();
  const calls: Call[] = names.map(name => ({ place: { name }, connections: [
    ...(metro.has(name) ? ['metro' as const] : []),
    ...(Object.values(ROUTES).filter(stations => stations.includes(name)).length > 1 ? ['commuter' as const] : []),
  ] }));
  return { id: 'simulated-route', line: { name: line }, destination: { name: route[end]! }, callsAfter: calls };
}
function stationLookup(key: 'from' | 'to'): Lookup {
  return {
    search(query, limit = 8, values) {
      const { route } = routeSelection(values);
      return route.filter(name => fold(name).includes(fold(query))).slice(0, limit).map(name => ({ value: id(name), label: name }));
    },
    resolve(value, values) {
      const selected = routeSelection({ ...values, [key]: value });
      const name = selected.route[key === 'from' ? selected.start : selected.end]!;
      return { value, label: name };
    },
  };
}
export const lookups = { from: stationLookup('from'), to: stationLookup('to') };
