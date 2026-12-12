import { describe, expect, it } from 'vitest';
import type { Service, View } from '../src/lib/model';
import { defaults, type ParamSchema } from '../src/lib/params';
import { readConfig, writeConfig } from '../src/lib/player/config';
import { clockBits, DIGIT_ROWS } from '../src/lib/replicas/mp-electronics-ave-madrid-barcelona/clock-digits';
import { fromFlat, mpElectronicsAveMadridBarcelona as board, toFlat, type AveOptions } from '../src/lib/replicas/mp-electronics-ave-madrid-barcelona/def';
import { CELLS, CLOCK, FACE_WIDTH, FIELD_X, panelCols } from '../src/lib/replicas/mp-electronics-ave-madrid-barcelona/geometry';
import { present, trainField, trainFor } from '../src/lib/replicas/mp-electronics-ave-madrid-barcelona/presenter';
import { renderToString } from '../src/lib/replicas/mp-electronics-ave-madrid-barcelona/render';
import { mpElectronicsAveMadridBarcelonaAnden as anden, type AveAndenOptions } from '../src/lib/replicas/mp-electronics-ave-madrid-barcelona-anden/def';
import { mpElectronicsAdif as ledFont, scrolls, textStrip } from '../src/lib/hardware';
import { layout, ROWS_WIDTH } from '../src/lib/replicas/mp-electronics-ave-madrid-barcelona-anden/geometry';
import { present as presentAnden } from '../src/lib/replicas/mp-electronics-ave-madrid-barcelona-anden/presenter';
import { renderToString as renderAnden } from '../src/lib/replicas/mp-electronics-ave-madrid-barcelona-anden/render';

const NOW = Date.UTC(2026, 10, 16, 13, 0, 0);
const boardDefaults = defaults(board.options) as AveOptions;
const andenDefaults = defaults(anden.options) as AveAndenOptions;
// The face of ADIF, as photographed in 2023; the white face is the default.
const boardOptions: AveOptions = { ...boardDefaults, face: 'adif' };
const andenOptions: AveAndenOptions = { ...andenDefaults, face: 'adif', dial: 'festina', clockSide: 'left' };

const ave: Service = {
  id: 'a',
  product: { name: 'AVE', shortName: 'AVE' },
  number: '3082',
  destination: { name: 'Madrid Puerta de Atocha', names: ['MADRID PTA. ATOCHA'] },
  callsAfter: [{ place: { name: 'Zaragoza Delicias' } }, { place: { name: 'Calatayud' } }],
  here: { departure: { scheduled: NOW + 31 * 60000 }, platform: { name: '1', confirmed: true } },
};
const view = (services: Service[]): View => ({ now: NOW, timeZone: 'Europe/Madrid', services, total: services.length, notices: [], placement: { platforms: [], cycle: true } });

describe('Madrid-Barcelona departure board', () => {
  it('starts with the white face of the first years, and so do the platform signs', () => {
    expect(boardDefaults.face).toBe('white');
    expect(andenDefaults).toMatchObject({ face: 'white', dial: 'original', clockSide: 'right' });
  });

  it('has the fields of the photographs, the train only 8 characters wide', () => {
    expect(CELLS.train).toBe(8);
    expect(FIELD_X.remarks + panelCols('remarks')).toBeLessThan(FACE_WIDTH);
    expect(CLOCK.x + CLOCK.width).toBeLessThan(FACE_WIDTH);
  });

  it('writes the clock in seven-segment digits and a narrow colon, the hour without its zero', () => {
    const nine = clockBits('9:58', CLOCK.width);
    const ten = clockBits('10:58', CLOCK.width);
    expect(nine.slice(0, 13).every((column) => column === 0)).toBe(true);
    expect(ten.slice(0, 13).some((column) => column !== 0)).toBe(true);
    expect(clockBits('09:58', CLOCK.width)).toEqual(nine);
    expect(clockBits('', CLOCK.width).every((column) => column === 0)).toBe(true);
    // Upright, and the colon two columns wide between the hours and the minutes.
    const one = clockBits('11:11', CLOCK.width);
    const first = (row: number) => one.findIndex((column) => (column >> row) & 1);
    expect(first(2)).toBe(first(DIGIT_ROWS - 3));
    const lit = one.map((column) => column !== 0);
    expect(lit.slice(22, 29).filter(Boolean)).toHaveLength(2);
  });

  it('fits the train in its field, the number at the right on the face of adif', () => {
    expect(trainFor(ave, 8)).toBe('AVE 3082');
    expect(trainFor(ave, 10)).toBe('AVE 03082');
    expect(trainField('AVE 03082', 10, 'adif')).toBe('AVE  03082');
    expect(trainField('AVE 9823', 10, 'white')).toBe('AVE 9823');
    expect(trainField('R 15624', 8, 'adif')).toBe('R  15624');
  });

  it('shows the trains and station time, and keeps them through the flat form', () => {
    const frame = present(view([ave]), boardOptions);
    expect(frame.rows[0]).toEqual({ time: '14:31', place: 'MADRID PTA. ATOCHA', train: 'AVE 3082', platform: '1', remarks: '' });
    expect(frame.clock).toBe(NOW);
    expect(frame.wide).toBe('SALIDAS/DEPARTURES');
    expect(present(view([]), boardDefaults).wide).toBe('SORTIDES/SALIDAS');
    expect(fromFlat(toFlat(frame))).toEqual(frame);
  });

  it('draws both faces, with and without the clock', () => {
    const frame = fromFlat(defaults(board.frame as ParamSchema));
    const adif = renderToString(frame, boardOptions);
    expect(adif).toContain('Sortides');
    expect(renderToString(frame, { ...boardOptions, face: 'white' })).toContain('italic');
    expect(renderToString(frame, { ...boardOptions, clock: false })).not.toEqual(adif);
  });

  it('keeps its settings in the URL', () => {
    const config = readConfig(board, new URLSearchParams('cara=white&reloj=false&lengua='));
    expect(config.options).toMatchObject({ face: 'white', clock: false, regional: '' });
    expect(readConfig(board, writeConfig(board, config))).toEqual(config);
  });
});

describe('Madrid-Barcelona platform sign', () => {
  it('puts the clock at either end, the number between it and the rows', () => {
    const left = layout('left');
    const right = layout('right');
    expect(left.clock.cx).toBeLessThan(left.platform.cx);
    expect(left.platform.cx).toBeLessThan(left.rowsX);
    expect(right.clock.cx).toBeGreaterThan(right.platform.cx);
    expect(right.platform.cx).toBeGreaterThan(right.rowsX);
  });

  it('shows the next train, its stops, and station time for the clock', () => {
    expect(presentAnden(view([ave]), andenOptions)).toEqual({
      time: '14:31', train: 'AVE  03082', destination: 'MADRID PTA. ATOCHA', line: 'EFECTUA PARADA EN: Zaragoza Delicias I Calatayud', platform: '1', clock: NOW, zone: 'Europe/Madrid',
    });
    expect(presentAnden(view([{ ...ave, callsAfter: [] }]), { ...andenOptions, face: 'white' })).toMatchObject({ train: 'AVE 03082', line: 'AVE' });
    expect(presentAnden(view([ave]), { ...andenOptions, regional: '' }).line).toBe('EFECTUA PARADA EN: Zaragoza Delicias Y Calatayud');
  });

  it('draws the two faces and the two clocks', () => {
    const frame = { time: '13:36', train: 'AVE 9823', destination: 'CAMP DE TARRAGONA', line: 'AVE', platform: '1' };
    const festina = renderAnden(frame, andenOptions);
    expect(festina).not.toEqual(renderAnden(frame, { ...andenOptions, dial: 'original' }));
    expect(festina).not.toEqual(renderAnden(frame, { ...andenOptions, dial: 'mp' }));
    expect(festina).not.toEqual(renderAnden(frame, { ...andenOptions, plate: 'logo' }));
    expect(andenDefaults.plate).toBe('mark');
    expect(festina).not.toEqual(renderAnden(frame, { ...andenOptions, face: 'white' }));
    expect(festina).not.toEqual(renderAnden(frame, { ...andenOptions, clockSide: 'right' }));
  });

  it('runs «EFECTUA PARADA EN:» and the next stops along the third row, even with one stop', () => {
    const one = presentAnden(view([{ ...ave, callsAfter: [{ place: { name: 'Calatayud' } }] }]), andenOptions).line;
    expect(one).toBe('EFECTUA PARADA EN: Calatayud');
    expect(scrolls(textStrip(ledFont.fold(one), ledFont), ROWS_WIDTH)).toBe(true);
  });

  it('draws the first clock smaller than the later ones, which keep their size', () => {
    const small = layout('right', 'original').clock;
    for (const dial of ['festina', 'mp'] as const) {
      const large = layout('right', dial).clock;
      expect(small.diameter).toBeLessThan(large.diameter * 0.7);
      expect(large).toEqual({ cx: layout('right').clock.cx, cy: layout('right').clock.cy, diameter: 56 });
    }
    // Still at the end of the face, with the number between it and the rows.
    expect(small.cx).toBeGreaterThan(layout('right', 'original').platform.cx);
    expect(layout('left', 'original').clock.cx).toBeLessThan(layout('left', 'original').platform.cx);
    // The number stays centred in the gap between the rows and the clock.
    const mid = (side: 'left' | 'right') => {
      const l = layout(side, 'original');
      const rows = side === 'right' ? l.rowsX + ROWS_WIDTH : l.rowsX;
      const clock = side === 'right' ? l.clock.cx - l.clock.diameter / 2 : l.clock.cx + l.clock.diameter / 2;
      return { number: l.platform.cx, middle: (rows + clock) / 2 };
    };
    for (const side of ['left', 'right'] as const) expect(mid(side).number).toBeCloseTo(mid(side).middle, 6);
  });

  it('announces arrivals on request: the origin, under «Procedencia»', () => {
    const arriving: Service = { ...ave, origin: { name: 'Lleida Pirineus' }, here: { arrival: { scheduled: NOW + 12 * 60000 }, departure: { scheduled: NOW + 15 * 60000 }, platform: { name: '6', confirmed: true } } };
    const options: AveAndenOptions = { ...andenOptions, face: 'white', clockSide: 'right', mode: 'arrivals', regional: '', english: true };
    expect(presentAnden(view([arriving]), options)).toMatchObject({ time: '14:12', destination: 'LLEIDA PIRINEUS', line: 'AVE', platform: '6' });
    expect(presentAnden(view([arriving]), { ...options, mode: 'departures' })).toMatchObject({ time: '14:15' });
    const frame = { time: '14:12', train: 'AVE 3082', destination: 'LLEIDA PIRINEUS', line: 'AVE', platform: '6' };
    const arrivals = renderAnden(frame, options);
    expect(arrivals).toContain('Procedencia');
    expect(arrivals).not.toContain('Destino');
    // English, where asked for; the Catalan stays as it was.
    expect(arrivals).toContain('/Time');
    expect(arrivals).toContain('/Coming from');
    expect(arrivals).toContain('Platform');
    expect(renderAnden(frame, { ...options, english: false })).not.toContain('Coming from');
    expect(renderAnden(frame, { ...options, english: false, regional: 'ca' })).toContain('Procedència');
    expect(renderAnden(frame, { ...options, regional: 'ca' })).toContain('Procedència');
    expect(renderAnden(frame, { ...options, mode: 'departures' })).toContain('Destino');
    // And in departures: «Destino» comes with «Destination».
    const departures = renderAnden(frame, { ...options, mode: 'departures' });
    expect(departures).toContain('/Time');
    expect(departures).toContain('/Destination');
    expect(renderAnden(frame, { ...options, mode: 'departures', english: false })).not.toContain('/Destination');
    expect(andenDefaults.english).toBe(false);
    expect(andenDefaults.mode).toBe('departures');
    expect(anden.selection(options).events).toBe('arrivals');
    expect(anden.selection({ ...options, mode: 'departures' }).events).toBe('departures');
  });

  it('keeps its settings in the URL', () => {
    const config = readConfig(anden, new URLSearchParams('lado=right&esfera=original&via=4'));
    expect(config.options).toMatchObject({ clockSide: 'right', dial: 'original' });
    expect(config.frame).toMatchObject({ platform: '4' });
    expect(readConfig(anden, writeConfig(anden, config))).toEqual(config);
  });
});
