import { mpElectronicsAdif as font } from '../../hardware';
import { clockTime, confirmedPlatform, destinationsOf, fitNames, nameLadder, platformDigits, text, type View } from '../../model';
import { eventOf, originsOf, trainField, trainFor } from '../mp-electronics-ave-madrid-barcelona/presenter';
import { boltedPlatform } from '../page-iberica-anden-electromagnetico/presenter';
import type { AveAndenFrame, AveAndenOptions } from './def';

const fold = font.fold;
/** What the running line says before the stops. */
const STOPS_AT = 'EFECTUA PARADA EN:';

/**
 * The running line: «EFECTUA PARADA EN:» and the stops, joined as photographed
 * at Lleida in 2023 («…ZARAGOZA DELICIAS I CALATAYUD»), with «Y» on a sign without Catalan;
 * with no stops, the product, as in 2006 («AVE»); then the station's notices.
 * On arrivals the stops ahead are of no use to anyone waiting: the product.
 */
function line(view: View, options: AveAndenOptions): string {
  const service = view.services[0];
  const stops = (options.mode === 'arrivals' ? [] : (service?.callsAfter ?? []))
    .filter((call) => !call.status)
    .map((call) => {
      const ladder = nameLadder(call.place);
      return ladder[1] ?? ladder[0] ?? '';
    })
    .filter(Boolean);
  if (stops.length) {
    const last = stops.pop()!;
    return `${STOPS_AT} ${stops.length ? `${stops.join(', ')} ${options.regional === 'ca' ? 'I' : 'Y'} ${last}` : last}`;
  }
  const product = service?.product?.shortName ?? text(service?.product?.name);
  if (product) return product;
  return view.notices.map((notice) => text(notice.text)).filter(Boolean).join(' - ');
}

const timeOf = (view: View): Pick<AveAndenFrame, 'clock' | 'zone'> => (view.now ? { clock: view.now, zone: view.timeZone } : {});

export function blank(view: View, options: AveAndenOptions): AveAndenFrame {
  return { time: '', train: '', destination: '', line: line({ ...view, services: [] }, options), platform: boltedPlatform(view), ...timeOf(view) };
}

export function present(view: View, options: AveAndenOptions): AveAndenFrame {
  const service = view.services[0];
  if (!service) return blank(view, options);
  const event = eventOf(service, options.mode);
  const at = event?.scheduled ?? event?.estimated;
  return {
    time: at === undefined ? '' : clockTime(at, view.timeZone),
    train: trainField(trainFor(service, 10), 10, options.face),
    destination: fitNames(options.mode === 'arrivals' ? originsOf(service) : destinationsOf(service), 18, '/', fold),
    line: line(view, options),
    platform: boltedPlatform(view) || platformDigits(confirmedPlatform(service.here?.platform)) || '',
    ...timeOf(view),
  };
}
