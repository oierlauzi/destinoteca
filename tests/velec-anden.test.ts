import { describe, expect, it } from 'vitest';
import { bakeTextLength } from '../src/lib/hardware';
import { CRT_RECONSTRUCTED, CRT_SEEN, crtHas } from '../src/lib/hardware/fonts/velec-crt';
import { VELEC_RECONSTRUCTED, VELEC_SEEN, velec5x7 } from '../src/lib/hardware/fonts/velec-5x7';
import { select } from '../src/lib/model';
import { defaults } from '../src/lib/params';
import { velecAndenDef, velecAndenServicioDef, type VelecFrame, type VelecOptions } from '../src/lib/replicas/velec-anden/def';
import { FACE, LAYOUT, MODULE, SCREEN, SERVICE, WINDOW } from '../src/lib/replicas/velec-anden/geometry';
import { blank, present, stopName } from '../src/lib/replicas/velec-anden/presenter';
import { dotState, monochromeText, renderToString, stopRows, timeCells } from '../src/lib/replicas/velec-anden/render';
import { buildDemoBoard, demoSnapshot, networkOf } from '../src/lib/sources/demo';

const options = defaults(velecAndenDef.options) as VelecOptions;
const frame = defaults(velecAndenDef.frame!) as VelecFrame;
const T0 = Date.UTC(2026, 11, 7, 9, 0, 0);

const viewOf = (network: string) => {
  const net = networkOf(network);
  return select(demoSnapshot(net, buildDemoBoard(net, 42, T0), T0), velecAndenDef.selection(options), { platforms: [], cycle: true } as never, T0);
};

describe('the Velec platform sign', () => {
  it('keeps the proportions read from the photographs', () => {
    expect(FACE.width / FACE.height).toBeCloseTo(3.4, 1);
    // Fourteen modules fill the window, the last ending where the plate ends.
    const last = LAYOUT.left + 13 * MODULE.step + MODULE.width;
    expect(last).toBeLessThan(WINDOW.width);
    expect(LAYOUT.plate.right).toBeCloseTo(last, 5);
    expect(WINDOW.x + WINDOW.width).toBeLessThan(SCREEN.x);
    expect(SCREEN.x + SCREEN.width).toBeLessThan(FACE.width);
    expect(MODULE.step / MODULE.width).toBeGreaterThan(1.2);
    // The service field ends where the destination row ends, its modules closer together.
    expect(SERVICE.left + (SERVICE.cells - 1) * SERVICE.step + MODULE.width).toBeCloseTo(last, 5);
    expect(SERVICE.step).toBeLessThan(MODULE.step);
  });

  it('writes the hours without a leading zero, the tens module blank', () => {
    expect(timeCells('09:01')).toEqual([' ', '9', '0', '1']);
    expect(timeCells('18:50')).toEqual(['1', '8', '5', '0']);
    const state = dotState({ ...frame, time: '09:01' }, 'anden');
    expect(state).toHaveLength(4 + 14);
    expect(state[0]).toEqual([0, 0, 0, 0, 0]);
    expect(state[1]).toEqual(velec5x7('9'));
  });

  it('lists the stops down the left column first, keeping both dashes on every row', () => {
    const rows = stopRows({ ...frame, stops: 'Port.Sintr, Algueirão, Mercês, Rio de Mouro, Agualv-Cac, Massamá, Monte Abraão, Queluz-Belas' });
    expect(rows).toHaveLength(7);
    expect(rows[0]).toBe('- PORT.SINTR- QUELUZ-BEL');
    expect(rows[6]).toBe('- MONTE ABRA-');
    expect(rows[2]).toBe('- MERCES    -');
    expect(stopRows({ ...frame, stops: '' })).toEqual([]);
  });

  it('cuts names to ten characters unless the place has a short form of its own', () => {
    expect(stopName({ name: 'Lisboa-Rossio' }, 'anden')).toBe('LISBOA-ROS');
    expect(stopName({ name: 'Agualva-Cacém', names: ['Agualv-Cac'] }, 'anden')).toBe('AGUALV-CAC');
    expect(stopName({ name: 'Braço de Prata', names: ['Braço Prata'] }, 'servicio')).toBe('BRAÇO PRATA');
  });

  it('presents the next train and the one after from the Sintra line', () => {
    const shown = present(viewOf('lisboa-sintra'), 'anden');
    expect(shown.destination === 'SINTRA' || shown.destination === 'MELECAS').toBe(true);
    expect(shown.stops.split(', ')[0]).toBe('CAMPOLIDE');
    expect(shown.next).not.toBe('');
    expect(shown.nextTime).toMatch(/^\d\d:\d\d$/);
    expect(present({ ...viewOf('lisboa-sintra'), services: [] }, 'anden')).toEqual(blank('anden'));
  });

  it('presents the kind of train on the Azambuja line', () => {
    const view = select(
      demoSnapshot(networkOf('lisboa-azambuja'), buildDemoBoard(networkOf('lisboa-azambuja'), 42, T0), T0),
      velecAndenServicioDef.selection(defaults(velecAndenServicioDef.options)),
      { platforms: [], cycle: true } as never,
      T0,
    );
    const shown = present(view, 'servicio');
    expect(shown.service).toBe('SUBURB');
    expect(dotState(shown, 'servicio')).toHaveLength(4 + 14 + 8);
  });

  it('shows the idle message with the modules blank', () => {
    const idle = { ...frame, idle: '21:06' };
    expect(dotState(idle, 'anden').every((module) => module.every((column) => column === 0))).toBe(true);
    expect(monochromeText(idle).big).not.toBe('');
    expect(renderToString(idle, options, 'anden')).toContain('próximo servicio en esta línea a las 21:06');
  });

  it('writes the next train in small and large letters on the last row', () => {
    const text = monochromeText(frame);
    expect(text.small).not.toBe('');
    expect(monochromeText({ ...frame, next: '' }).small).toBe('');
  });

  it('never lets typed text into the markup', () => {
    const svg = renderToString({ ...frame, destination: '<script>', stops: '</svg>' }, { ...options, platform: '<b' }, 'anden');
    expect(svg).not.toContain('<script>');
    expect(svg).not.toContain('<b<');
  });

  it('sets every text so that it can be baked', () => {
    expect(bakeTextLength(renderToString(frame, options, 'anden'))).not.toContain('textLength');
  });

  it('keeps what was seen apart from what was drawn to match', () => {
    expect(VELEC_SEEN.filter((char) => VELEC_RECONSTRUCTED.includes(char))).toEqual([]);
    expect(CRT_SEEN.filter((char) => CRT_RECONSTRUCTED.includes(char))).toEqual([]);
    for (const char of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-.') expect(crtHas(char), char).toBe(true);
    for (const char of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789') expect(velec5x7(char).some(Boolean), char).toBe(true);
  });

  it('draws the badge it is asked for', () => {
    const sagem = renderToString(frame, { ...options, brand: 'sagem' }, 'anden');
    const velec = renderToString(frame, options, 'anden');
    expect(sagem).not.toBe(velec);
    expect(renderToString(frame, { ...options, brand: 'none' }, 'anden').length).toBeLessThan(velec.length);
  });

  it('lights its window from the top only when asked', () => {
    expect(options.light).toBe(false);
    expect(renderToString(frame, options, 'anden')).not.toContain('velec-light');
    expect(renderToString(frame, { ...options, light: true }, 'anden')).toContain('url(#velec-light)');
  });

  it('leaves room between the platform plate and the destination row', () => {
    expect(LAYOUT.destinationTop - (LAYOUT.plate.top + LAYOUT.plate.height)).toBeGreaterThan(1);
  });

  it('leaves room between «DESTINO» and the destination row', () => {
    expect(LAYOUT.destinationTop - LAYOUT.destino.baseline).toBeGreaterThan(1.5);
    expect(LAYOUT.destino.baseline - LAYOUT.destino.cap).toBeGreaterThan(LAYOUT.timeTop + MODULE.height);
  });
});
