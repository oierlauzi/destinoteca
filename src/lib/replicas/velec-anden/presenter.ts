import { boardTime, clockTime, destinationsOf, fitName, text, type Place, type Service, type View } from '../../model';
import { velecFold } from '../../hardware/fonts/velec-5x7';
import type { VelecFrame, VelecLayout } from './def';
import { LAYOUT, SERVICE } from './geometry';

export function blank(layout: VelecLayout): VelecFrame {
  const frame: VelecFrame = { time: '', destination: '', stops: '', next: '', nextTime: '', idle: '' };
  if (layout === 'servicio') Object.assign(frame, { service: '', remarks: '' });
  return frame;
}

const POLICY = { events: 'departures', sortBy: 'scheduled' } as const;

/**
 * How a screen writes a stop. The monochrome screens cut names to ten
 * characters, unless the place has a short form of its own that fits:
 * «LISBOA-ROS», «QUELUZ-BEL», but «AGUALV-CAC», «S.CR.-DAMA» (Sintra 4).
 * The colour screens take twelve and keep the accents: «LISBOA-ORIEN»,
 * «BRAÇO PRATA» (Moscavide).
 */
export const stopName = (place: Place, layout: VelecLayout): string =>
  layout === 'anden' ? fitName(place, 10, velecFold) : fitName(place, 12, (value) => value.toLocaleUpperCase('pt'));

/** Where a train ends, in the fourteen modules. */
const destination = (service: Service): string => {
  const end = service.headsign !== undefined ? [{ name: text(service.headsign) }] : destinationsOf(service);
  return end.map((place) => fitName(place, LAYOUT.destinationCells, velecFold)).join('/').slice(0, LAYOUT.destinationCells);
};

export function present(view: View, layout: VelecLayout): VelecFrame {
  const [service, after] = view.services;
  if (!service) return blank(layout);
  const at = boardTime(service, POLICY);
  const stops = (service.callsAfter ?? []).filter((call) => !call.status).map((call) => stopName(call.place, layout));
  const frame: VelecFrame = {
    time: at === undefined ? '' : clockTime(at, view.timeZone),
    destination: destination(service),
    stops: stops.slice(0, 14).join(', '),
    next: '',
    nextTime: '',
    idle: '',
  };
  if (layout === 'anden' && after) {
    const nextAt = boardTime(after, POLICY);
    const end = destinationsOf(after)[0];
    frame.next = end ? fitName(end, 10, velecFold) : '';
    frame.nextTime = nextAt === undefined ? '' : clockTime(nextAt, view.timeZone);
  }
  if (layout === 'servicio') {
    frame.service = velecFold(service.product?.shortName ?? text(service.product?.name)).slice(0, SERVICE.cells).trim();
    frame.remarks = 'PARTIDA';
  }
  return frame;
}
