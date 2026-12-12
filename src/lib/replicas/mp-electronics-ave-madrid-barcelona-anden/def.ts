import type { SelectionPolicy } from '../../model';
import type { ParamSchema, Values } from '../../params';
import { motionField, type HandMotion } from '../clock-hands';
import { AMBER, GREEN, RED } from '../mp-electronics-adif/def';
import type { Face, Mode, Regional } from '../mp-electronics-ave-madrid-barcelona/labels';
import type { ReplicaDef } from '../types';
import { HEIGHT, WIDTH, type ClockSide } from './geometry';

/**
 * The platform sign of the Madrid-Barcelona high-speed line, as at Lleida
 * Pirineus and Camp de Tarragona: the next train on three rows of LED panels
 * (time and train; destination; a running line), the platform number printed
 * large and a round clock. It has worn a white face and, later, ADIF's.
 */
export interface AveAndenFrame {
  time: string;
  train: string;
  destination: string;
  /** The third row: the stops, running when they do not fit. */
  line: string;
  platform: string;
  /** Station time, for the clock. */
  clock?: number;
  zone?: string;
}

export interface AveAndenOptions {
  /** Departures, or arrivals, whose second row says «Procedencia» (Madrid-Puerta de Atocha, vía 6). */
  mode: Mode;
  face: Face;
  clockSide: ClockSide;
  regional: Regional;
  /** English as a second language on the white face (Madrid-Puerta de Atocha); ADIF's face always prints it. */
  english: boolean;
  /** The first white clock, Festina's, or MP Electronics' own dial. */
  dial: 'festina' | 'original' | 'mp';
  /** MP Electronics on the frame: its mark alone on a plate, or the whole logo printed (Tarragona). */
  plate: 'mark' | 'logo';
  motion: HandMotion;
  color: string;
  lineColor: string;
  lineScroll: boolean;
  lineSpeed: number;
  deadOn: number;
  deadOff: number;
  deadRows: number;
  deadSeed: number;
  [key: string]: unknown;
}

const colorChoices = [
  { value: AMBER, label: 'adif.color.amber' },
  { value: GREEN, label: 'adif.color.green' },
  { value: RED, label: 'adif.color.red' },
];

export const optionsSchema: ParamSchema = {
  groups: [
    { id: 'board', label: 'adif.group.board' },
    { id: 'look', label: 'adif.group.look' },
    { id: 'defects', label: 'adif.group.defects' },
  ],
  fields: [
    {
      key: 'mode', urlKey: 'modo', type: 'select', label: 'adif.opt.mode', default: 'departures', group: 'board',
      choices: [{ value: 'departures', label: 'adif.mode.departures' }, { value: 'arrivals', label: 'adif.mode.arrivals' }],
    },
    {
      key: 'face', urlKey: 'cara', type: 'select', label: 'ave.mp.opt.face', help: 'ave.mp.opt.face.help', default: 'white', group: 'board',
      choices: [{ value: 'white', label: 'ave.mp.face.white' }, { value: 'adif', label: 'ave.mp.face.adif' }],
    },
    {
      key: 'clockSide', urlKey: 'lado', type: 'select', label: 'ave.mp.opt.clockSide', default: 'right', group: 'board',
      choices: [{ value: 'left', label: 'ave.mp.clockSide.left' }, { value: 'right', label: 'ave.mp.clockSide.right' }],
    },
    {
      key: 'regional', urlKey: 'lengua', type: 'select', label: 'adif.opt.regional', help: 'ave.mp.opt.regional.help', default: 'ca', group: 'board',
      choices: [{ value: '', label: 'adif.regional.none' }, { value: 'ca', label: 'adif.regional.ca' }],
    },
    { key: 'english', urlKey: 'ingles', type: 'boolean', label: 'ave.mp.opt.english', help: 'ave.mp.opt.english.help', default: false, group: 'board' },
    {
      key: 'dial', urlKey: 'esfera', type: 'select', label: 'ave.mp.opt.dial', help: 'ave.mp.opt.dial.help', default: 'original', group: 'board',
      choices: [
        { value: 'original', label: 'ave.mp.dial.original' },
        { value: 'festina', label: 'ave.mp.dial.festina' },
        { value: 'mp', label: 'ave.mp.dial.mp' },
      ],
    },
    {
      key: 'plate', urlKey: 'placa', type: 'select', label: 'ave.mp.opt.plate', default: 'mark', group: 'board',
      choices: [{ value: 'mark', label: 'ave.mp.plate.mark' }, { value: 'logo', label: 'ave.mp.plate.logo' }],
    },
    motionField('board'),
    { key: 'color', type: 'color', label: 'adif.opt.color', default: AMBER, group: 'look', choices: colorChoices },
    { key: 'lineColor', urlKey: 'colorfila', type: 'color', label: 'anden.mp.opt.lineColor', default: AMBER, group: 'look', choices: colorChoices },
    { key: 'lineScroll', urlKey: 'scroll', type: 'boolean', label: 'adif.opt.wideScroll', default: true, group: 'look' },
    { key: 'lineSpeed', urlKey: 'speed', type: 'range', label: 'adif.opt.wideSpeed', default: 24, min: 4, max: 60, step: 1, unit: 'col/s', group: 'look' },
    { type: 'switch', key: 'deadPixels', label: 'adif.opt.deadPixels', controls: ['deadOn', 'deadOff', 'deadRows'], on: { deadOn: 0, deadOff: 1, deadRows: 3 }, group: 'defects' },
    { key: 'deadOn', urlKey: 'deadon', type: 'range', label: 'adif.opt.deadOn', default: 0, min: 0, max: 10, step: 0.5, unit: '%', group: 'defects' },
    { key: 'deadOff', urlKey: 'deadoff', type: 'range', label: 'adif.opt.deadOff', default: 0, min: 0, max: 20, step: 0.5, unit: '%', group: 'defects' },
    { key: 'deadRows', urlKey: 'deadrows', type: 'range', label: 'adif.opt.deadRows', help: 'adif.opt.deadRows.help', default: 0, min: 0, max: 20, step: 1, unit: '%', group: 'defects' },
    { key: 'deadSeed', urlKey: 'deadseed', type: 'number', label: 'adif.opt.deadSeed', default: 1, min: 0, max: 0xffffffff, group: 'defects', hidden: true, shuffle: true },
  ],
};

// The URL keys of MP Electronics' other platform signs, where the meaning is the same. The example is Lleida in 2006.
export const frameSchema: ParamSchema = {
  fields: [
    { key: 'time', urlKey: 'h1', type: 'text', label: 'adif.frame.time', default: '13:36', maxLength: 5 },
    { key: 'train', urlKey: 't1', type: 'text', label: 'adif.frame.train', default: 'AVE 9823', maxLength: 10 },
    { key: 'destination', urlKey: 'd1', type: 'text', label: 'anden.mp.frame.destination', default: 'CAMP DE TARRAGONA', maxLength: 18 },
    { key: 'line', urlKey: 'fila', type: 'text', label: 'anden.mp.frame.line', default: 'AVE' },
    { key: 'platform', urlKey: 'via', type: 'text', label: 'anden.frame.platform', default: '1', maxLength: 2 },
  ],
};

const selection = (options: Values): SelectionPolicy => ({
  events: options.mode === 'arrivals' ? 'arrivals' : 'departures',
  platforms: 'one',
  portions: 'merge',
  sortBy: 'scheduled',
  keepAfterMs: 60_000,
  includeCancelled: false,
  window: { size: 1, mode: 'top', dwellMs: 0 },
});

export const mpElectronicsAveMadridBarcelonaAnden: ReplicaDef = {
  id: 'mp-electronics-ave-madrid-barcelona-anden',
  viewBox: { width: WIDTH, height: HEIGHT },
  reads: ['services', 'time'],
  needs: { services: 1, calls: true },
  options: optionsSchema,
  frame: frameSchema,
  selection,
  sourceDefaults: { demo: { network: 'long-distance' }, adif: { traffic: 'RL' } },
  load: async () => (await import('./index')).default,
};
