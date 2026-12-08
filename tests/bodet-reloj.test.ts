import { describe, expect, it } from 'vitest';
import { defaults } from '../src/lib/params';
import { bodetReloj as def, type BodetRelojOptions } from '../src/lib/replicas/bodet-reloj/def';
import { BODET_RECONSTRUCTED, BODET_SEEN, segmentsOf } from '../src/lib/replicas/bodet-reloj/digits';
import { DIGIT, HOUSING, SECONDS_SCALE } from '../src/lib/replicas/bodet-reloj/geometry';
import { digitsOf, renderToString } from '../src/lib/replicas/bodet-reloj/render';

const options = defaults(def.options) as BodetRelojOptions;

describe('the Bodet clock', () => {
  it('shows station time, and rests at 10:10 with none', async () => {
    const impl = await def.load();
    const view = { now: Date.UTC(2026, 11, 7, 8, 46, 33), timeZone: 'Europe/Lisbon', services: [], total: 0, notices: [], placement: { platforms: [], cycle: true } };
    expect(impl.present(view, options)).toEqual({ time: view.now, zone: 'Europe/Lisbon' });
    expect(impl.blank({ ...view, now: 0 }, options)).toEqual({});
    expect(renderToString({})).toContain('Reloj Bodet: 10:10:32');
    expect(renderToString({ time: view.now, zone: 'Europe/Lisbon' })).toContain('Reloj Bodet: 8:46:33');
  });

  it('leaves the tens of the hour blank before ten', () => {
    expect(digitsOf(8 * 3600 + 46 * 60 + 33)).toEqual([' ', '8', '4', '6', '3', '3']);
    expect(digitsOf(18 * 3600 + 5)).toEqual(['1', '8', '0', '0', '0', '5']);
  });

  it('keeps the proportions of the photograph', () => {
    expect(SECONDS_SCALE).toBeCloseTo(2 / 3, 1);
    expect(HOUSING.width / HOUSING.height).toBeCloseTo(4, 0);
    expect(DIGIT.slant).toBeGreaterThan(0);
  });

  it('keeps the digits seen apart from those drawn to match, and knows them all', () => {
    expect(BODET_SEEN.filter((char) => BODET_RECONSTRUCTED.includes(char))).toEqual([]);
    for (const char of '0123456789') expect(segmentsOf(char).size, char).toBeGreaterThan(1);
    expect(segmentsOf(' ').size).toBe(0);
  });

  it('starts on Portuguese time', () => {
    expect(def.sourceDefaults?.device?.zone).toBe('Europe/Lisbon');
    expect(def.reads).toEqual(['time']);
  });

  it('glows from its tube unless told not to', () => {
    expect(options.light).toBe(true);
    expect(renderToString({}, options)).toContain('url(#bodet-lamp)');
    expect(renderToString({}, { ...options, light: false })).not.toContain('bodet-lamp');
  });
});
