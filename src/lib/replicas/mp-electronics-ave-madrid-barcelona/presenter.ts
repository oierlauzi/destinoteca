import { mpElectronicsAdif as font } from '../../hardware';
import {
  bestTime,
  clockTime,
  confirmedPlatform,
  delayMinutes,
  destinationsOf,
  fitNames,
  platformDigits,
  portionsOf,
  text,
  type EventTime,
  type Place,
  type Service,
  type View,
} from '../../model';
import { remarkWords } from '../mp-electronics-adif/labels';
import type { AveFrame, AveOptions, AveRow } from './def';
import { CELLS, ROWS } from './geometry';
import { idleText, type Mode } from './labels';

const fold = font.fold;
const SHOW_DELAY = 3;

const blankRow: AveRow = { time: '', place: '', train: '', platform: '', remarks: '' };

/**
 * The product and the train's number in a field `cells` wide: "AVE 3123",
 * "R 15624". The number keeps its leading zeros when there is room ("AVE
 * 03082" on the platform signs) and drops them when there is not ("AVE 3123"
 * on the board); the product is cut short if it still does not fit.
 */
export function trainFor(service: Service, cells: number): string {
  const portions = portionsOf(service);
  const raw = portions.map((portion) => portion.number).find(Boolean) ?? service.number ?? '';
  const product = fold(service.product?.shortName ?? text(service.product?.name)).trim();
  const padded = /^\d+$/.test(raw) && raw.length < 5 ? raw.padStart(5, '0') : raw;
  const plain = /^\d+$/.test(raw) ? String(Number(raw)) : raw;
  const number = product.length + 1 + padded.length <= cells || !product ? padded : plain;
  const room = cells - number.length - 1;
  return [product.slice(0, Math.max(0, room)).trim(), number].filter(Boolean).join(' ').slice(0, cells);
}

/**
 * A train field as ADIF's software fills it: the product from the left, the
 * number from the right («R  15624», «AVE  03082», 2023). In the first years
 * the number followed the product after one space («AVE 9823», 2006).
 */
export function trainCells(value: string, cells: number): string {
  const folded = font.fold(value).slice(0, cells).trim();
  const words = folded.split(/\s+/).filter(Boolean);
  if (words.length < 2) return folded.padEnd(cells);
  const number = words.pop()!;
  const product = words.join(' ').slice(0, Math.max(0, cells - number.length - 1));
  return product.padEnd(cells - number.length) + number;
}

/** The train as the board of each face was photographed filling it. */
export const trainField = (value: string, cells: number, face: AveOptions['face']): string =>
  face === 'adif' ? trainCells(value, cells).trimEnd() : value;

export const eventOf = (service: Service, mode: Mode): EventTime | undefined =>
  mode === 'arrivals' ? (service.here?.arrival ?? service.here?.departure) : (service.here?.departure ?? service.here?.arrival);

export function originsOf(service: Service): Place[] {
  const origins = portionsOf(service)
    .map((portion) => portion.origin ?? service.origin ?? portion.callsBefore?.[0]?.place ?? service.callsBefore?.[0]?.place)
    .filter((place): place is Place => place !== undefined);
  return origins.filter((place, i) => origins.findIndex((other) => other.name === place.name) === i);
}

function remarks(service: Service, event: EventTime | undefined, view: View, options: AveOptions): string {
  const words = remarkWords(options.regional);
  if (service.status === 'cancelled') return words.cancelled;
  const late = delayMinutes(event);
  const at = bestTime(event);
  if (late !== undefined && late >= SHOW_DELAY && at !== undefined) return `${words.estimated} ${clockTime(at, view.timeZone)}`;
  if (service.status === 'delayed') return words.delayed;
  return '';
}

function row(service: Service, view: View, options: AveOptions): AveRow {
  const event = eventOf(service, options.mode);
  const scheduled = event?.scheduled ?? bestTime(event);
  const places = options.mode === 'arrivals' ? originsOf(service) : destinationsOf(service);
  return {
    time: scheduled === undefined ? '' : clockTime(scheduled, view.timeZone),
    place: fitNames(places, CELLS.place, '/', fold),
    train: trainField(trainFor(service, CELLS.train), CELLS.train, options.face),
    platform: platformDigits(confirmedPlatform(service.here?.platform)) ?? '',
    remarks: remarks(service, event, view, options),
  };
}

function wideText(view: View, options: AveOptions): string {
  const notices = view.notices.map((notice) => text(notice.text)).filter(Boolean);
  if (notices.length) return notices.join(' - ');
  return options.wideIdle || idleText(options.mode, options.face, options.regional);
}

const timeOf = (view: View): Pick<AveFrame, 'clock' | 'zone'> => (view.now ? { clock: view.now, zone: view.timeZone } : {});

export function blank(view: View, options: AveOptions): AveFrame {
  return { rows: Array.from({ length: ROWS }, () => blankRow), wide: wideText(view, options), ...timeOf(view) };
}

export function present(view: View, options: AveOptions): AveFrame {
  const rows = view.services.slice(0, ROWS).map((service) => row(service, view, options));
  while (rows.length < ROWS) rows.push(blankRow);
  return { rows, wide: wideText(view, options), ...timeOf(view) };
}
