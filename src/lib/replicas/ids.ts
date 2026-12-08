/**
 * The ids of every replica, without loading any of them. Catalog entries are
 * validated against this list. Ids end up in embed URLs on other people's
 * pages, so one is never renamed or reused.
 */
export const REPLICA_IDS = ['page-iberica-anden-electromagnetico', 'page-iberica-vestibulo-2-lineas', 'page-iberica-vestibulo-4-lineas', 'page-iberica-anden-continuo', 'page-iberica-acceso-atocha', 'page-iberica-anden-atocha', 'page-iberica-pasarela-atocha', 'mp-electronics-adif', 'festina-adif', 'mp-electronics-adif-anden', 'mp-electronics-adif-anden-reloj', 'mp-electronics-adif-anden-vertical', 'mp-electronics-adif-cercanias', 'solari-renfe-largo-recorrido', 'solari-renfe-cercanias', 'page-iberica-anden-sin-led', 'page-iberica-anden-dos-vias', 'ikusi-anden-atocha', 'ikusi-aeropuerto', 'ikusi-metro-bilbao-anden', 'ikusi-metro-bilbao-avisos', 'ikusi-euskotren-anden', 'reloj-cercanias', 'reloj-euskotren', 'aeg-anden-ave', 'aeg-anden-pequeno', 'aeg-vestibulo', 'mp-electronics-ave-madrid-barcelona', 'mp-electronics-ave-madrid-barcelona-anden', 'talgo-350-puerta', 'talgo-vii-puerta', 'velec-anden', 'velec-anden-servicio', 'bodet-reloj'] as const;

export type ReplicaId = (typeof REPLICA_IDS)[number];

export function isReplicaId(id: string): id is ReplicaId {
  return (REPLICA_IDS as readonly string[]).includes(id);
}
