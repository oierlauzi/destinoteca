// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FixedClock, StationClock, type BoardSnapshot } from '../src/lib/model';
import { defaults } from '../src/lib/params';
import { readConfig, sourceSchema, writeConfig } from '../src/lib/player/config';
import { ReplicaSession, SourceHub } from '../src/lib/player/session';
import { ManualTicker } from '../src/lib/player/ticker';
import impl, { present } from '../src/lib/replicas/cercanias-civia-interior';
import { civiaInterior } from '../src/lib/replicas/cercanias-civia-interior/def';
import { create, parseReading, REFRESH_MS, MAX_AGE_MS } from '../src/lib/sources/madrid-weather';
import { madridWeatherDef } from '../src/lib/sources/madrid-weather/def';
import { sourcesFor } from '../src/lib/sources/registry';

const NOW = Date.UTC(2026, 11, 5, 19, 32);
const config = defaults(sourceSchema(civiaInterior, madridWeatherDef));
const payload = (temperature = 12.4, at = NOW) => ({ current: { temperature_2m: temperature, time: at / 1000 }, current_units: { temperature_2m: '°C' } });
const response = (temperature = 12.4) => ({ ok: true, json: async () => payload(temperature) });
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

function start(overrides = {}) {
  const clock = new StationClock(new FixedClock(NOW));
  const snapshots: BoardSnapshot[] = [];
  const status = vi.fn();
  const source = create({ ...config, ...overrides }, { clock }, new FixedClock(NOW));
  source.start({ onSnapshot: value => snapshots.push(value), onStatus: status, onTime: (value, frozen) => clock.anchor(value, frozen) });
  return { source, clock, snapshots, status };
}

describe('Madrid weather and clock', () => {
  it('rejects missing, stale, future, non-Celsius and malformed readings; accepts zero and negative temperatures', () => {
    expect(parseReading(payload(0), NOW).temperatureC).toBe(0);
    expect(parseReading(payload(-3.2), NOW).temperatureC).toBe(-3.2);
    for (const bad of [null, {}, payload(NaN), payload(100), payload(5, NOW - MAX_AGE_MS - 1), payload(5, NOW + 600_000), { ...payload(), current_units: { temperature_2m: '°F' } }]) {
      expect(() => parseReading(bad, NOW)).toThrow();
    }
  });
  it('polls, clears failed readings, recovers and stops polling', async () => {
    vi.useFakeTimers();
    const fetcher = vi.fn().mockResolvedValueOnce(response()).mockRejectedValueOnce(new Error('offline')).mockResolvedValue(response(14));
    vi.stubGlobal('fetch', fetcher);
    const { source, snapshots, status } = start();
    await vi.advanceTimersByTimeAsync(0);
    expect(snapshots.at(-1)?.weather?.temperatureC).toBe(12.4);
    expect(snapshots.at(-1)?.services[0]?.callsAfter?.[0]).toMatchObject({ place: { name: 'ATOCHA' }, connections: ['metro', 'commuter'] });
    await vi.advanceTimersByTimeAsync(REFRESH_MS);
    expect(snapshots.at(-1)?.weather?.temperatureC).toBeUndefined();
    expect(status).toHaveBeenLastCalledWith('error');
    await vi.advanceTimersByTimeAsync(REFRESH_MS);
    expect(snapshots.at(-1)?.weather?.temperatureC).toBe(14);
    source.stop();
    await vi.advanceTimersByTimeAsync(REFRESH_MS);
    expect(fetcher).toHaveBeenCalledTimes(3);
  });
  it('manual temperature makes no network request and a manual clock is frozen', () => {
    const fetcher = vi.fn(); vi.stubGlobal('fetch', fetcher);
    const { source, snapshots, clock } = start({ weatherMode: 'manual', temperature: -2, clockMode: 'manual', time: '07:45' });
    expect(fetcher).not.toHaveBeenCalled();
    expect(snapshots.at(-1)?.weather?.temperatureC).toBe(-2);
    expect(clock.anchored).toBe(true);
    expect(new Date(clock.now()).toISOString()).toContain('06:45:00');
    source.stop();
  });
  it('aborts pending work on stop and ignores late responses', async () => {
    vi.useFakeTimers();
    let resolve!: (value: ReturnType<typeof response>) => void;
    const fetcher = vi.fn(() => new Promise<ReturnType<typeof response>>(done => { resolve = done; }));
    vi.stubGlobal('fetch', fetcher);
    const { source, snapshots } = start();
    const signal = (fetcher.mock.calls as unknown as [string, RequestInit][])[0]![1].signal!;
    source.stop(); expect(signal.aborted).toBe(true);
    resolve(response()); await vi.advanceTimersByTimeAsync(0);
    expect(snapshots).toHaveLength(1);
    expect(vi.getTimerCount()).toBe(0);
  });
  it('times out a stalled request and retries later', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('fetch', vi.fn((_url, init: RequestInit) => new Promise((_resolve, reject) => {
      init.signal!.addEventListener('abort', () => reject(new Error('aborted')));
    })));
    const { source, status } = start();
    await vi.advanceTimersByTimeAsync(10_000);
    expect(status).toHaveBeenLastCalledWith('error');
    source.stop();
    expect(vi.getTimerCount()).toBe(0);
  });
  it('is offered only to temperature readers and preserves manual URLs', () => {
    expect(sourcesFor(['time'])).not.toContain(madridWeatherDef);
    expect(sourcesFor(civiaInterior.reads)).toContain(madridWeatherDef);
    const raw = readConfig(civiaInterior, new URLSearchParams('source=raw&hora=07:45&temperatura=21°C'));
    expect(raw.frame.time).toBe('07:45'); expect(raw.options.temperature).toBe('21°C');
    const manual = readConfig(civiaInterior, new URLSearchParams('source=madrid-weather&reloj=manual&hora=08:30&clima=manual&grados=-2'));
    expect(manual.sourceConfig.temperature).toBe(-2);
    expect(readConfig(civiaInterior, writeConfig(civiaInterior, manual))).toEqual(manual);
    const edited = readConfig(civiaInterior, new URLSearchParams('source=madrid-weather'));
    edited.sourceConfig.weatherMode = 'manual';
    edited.sourceConfig.temperature = -2;
    expect(writeConfig(civiaInterior, edited).get('grados')).toBe('-2');
    expect(readConfig(civiaInterior, writeConfig(civiaInterior, edited)).sourceConfig.temperature).toBe(-2);
  });
  it('advances the displayed clock through the shared session without changing the route, including Madrid DST', async () => {
    const device = new FixedClock(Date.UTC(2026, 2, 29, 0, 59));
    const hub = new SourceHub(new StationClock(device));
    const ticker = new ManualTicker();
    const host = document.createElement('div');
    await hub.setSource(madridWeatherDef, { ...config, weatherMode: 'manual', temperature: 18 });
    const session = new ReplicaSession(civiaInterior, impl, host, hub, ticker, { options: defaults(civiaInterior.options), placement: { platforms: [], cycle: false } });
    expect(session.state.frame).toMatchObject({ time: '01:59', stop1: 'ATOCHA', temperature: '18°C' });
    device.advance(60_000); ticker.advance(60_000);
    expect(session.state.frame).toMatchObject({ time: '03:00', stop1: 'ATOCHA' });
    expect(session.toSVG()).toContain('03:00');
    await hub.setSource(madridWeatherDef, { ...config, weatherMode: 'manual', clockMode: 'manual', time: '07:45', temperature: 20 });
    ticker.advance(1000); device.advance(60_000); ticker.advance(60_000);
    expect(session.state.frame).toMatchObject({ time: '07:45', temperature: '20°C' });
    expect(host.querySelectorAll('svg')).toHaveLength(1);
    session.destroy(); hub.destroy();
  });
  it('shows an explicit unavailable temperature instead of the legacy manual fallback after a live error', () => {
    const frame = present({ now: NOW, timeZone: 'Europe/Madrid', weather: {}, services: [], total: 0, notices: [], placement: { platforms: [], cycle: false } });
    expect(impl.renderToString(frame, { temperature: '19°C' })).toContain('—°C');
  });
});
