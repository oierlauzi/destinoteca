import { routeService } from './routes';
export { lookups } from './routes';
import { atTimeOfDay, RealClock, type BoardSnapshot, type Call, type Clock } from '../../model';
import type { Values } from '../../params';
import type { SourceEnv, SourceHandlers, SourceInstance } from '../types';

/** Fixed city coordinates: no geolocation permission or private location. */
export const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast?latitude=40.4168&longitude=-3.7038&current=temperature_2m&temperature_unit=celsius&timeformat=unixtime&timezone=UTC';
export const REFRESH_MS = 15 * 60_000;
export const MAX_AGE_MS = 60 * 60_000;
export interface Reading { temperatureC: number; observedAt: number }

export function parseReading(data: unknown, now: number): Reading {
  const body = data as { current?: { temperature_2m?: unknown; time?: unknown }; current_units?: { temperature_2m?: unknown } } | null;
  const value = body?.current?.temperature_2m;
  const timestamp = body?.current?.time;
  if (body?.current_units?.temperature_2m !== '°C' || typeof value !== 'number' || !Number.isFinite(value) || value < -90 || value > 65 || typeof timestamp !== 'number' || !Number.isFinite(timestamp)) throw new Error('Invalid weather');
  const observedAt = timestamp * 1000;
  if (now - observedAt > MAX_AGE_MS || observedAt - now > 5 * 60_000) throw new Error('Outdated weather');
  return { temperatureC: value, observedAt };
}

const str = (v: unknown): string => typeof v === 'string' ? v : '';
export function snapshot(config: Values, now: number, weather: Reading | undefined): BoardSnapshot {
  const calls: Call[] = [];
  for (let i = 1; i <= 4; i++) {
    const name = str(config[`stop${i}`]).trim();
    if (!name) continue;
    const connection = config[`connection${i}`];
    const connections: NonNullable<Call['connections']> = [];
    if (connection === 'metro' || connection === 'both') connections.push('metro');
    if (connection === 'cercanias' || connection === 'both') connections.push('commuter');
    calls.push({ place: { name }, connections });
  }
  return {
    kind: 'board', generatedAt: now, station: { name: 'Madrid', timeZone: 'Europe/Madrid' },
    weather: { temperatureC: weather?.temperatureC, observedAt: weather?.observedAt },
    services: config.routeMode === 'line' ? [routeService(config)] : [{ id: 'manual-route', line: { name: str(config.line) }, destination: { name: str(config.destination) }, callsAfter: calls }],
  };
}

/** Polling belongs to a source, never to the renderer. The weather clock stays
 * real even if the user freezes the display clock at a different hour. */
export function create(config: Values, env: SourceEnv, weatherClock: Clock = new RealClock()): SourceInstance {
  let stopped = true;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let controller: AbortController | undefined;
  let reading: Reading | undefined;
  let generation = 0;
  return {
    start(handlers: SourceHandlers) {
      stopped = false;
      const current = ++generation;
      const active = () => !stopped && current === generation;
      const emit = () => handlers.onSnapshot(snapshot(config, env.clock.now(), reading));
      if (config.clockMode === 'manual') {
        const at = atTimeOfDay(env.clock.now(), str(config.time), 'Europe/Madrid');
        if (at !== undefined) handlers.onTime?.(at, true);
      }
      if (config.weatherMode === 'manual') {
        const value = Number(config.temperature);
        reading = Number.isFinite(value) && value >= -50 && value <= 60 ? { temperatureC: value, observedAt: weatherClock.now() } : undefined;
        emit(); handlers.onStatus(reading ? 'live' : 'nodata');
        return;
      }
      reading = undefined;
      emit();
      const poll = async (): Promise<void> => {
        controller = new AbortController();
        const request = controller;
        const timeout = setTimeout(() => request.abort(), 10_000);
        handlers.onStatus('connecting');
        try {
          const response = await fetch(WEATHER_URL, { signal: request.signal, credentials: 'omit' });
          if (!response.ok) throw new Error('Weather request failed');
          const next = parseReading(await response.json(), weatherClock.now());
          if (!active()) return;
          reading = next;
          emit(); handlers.onStatus('live');
        } catch {
          if (!active()) return;
          // Do not pass an old value off as current weather. Clock and route
          // remain usable while the temperature is unavailable.
          reading = undefined;
          emit(); handlers.onStatus('error');
        } finally {
          clearTimeout(timeout);
          if (active()) timer = setTimeout(() => { void poll(); }, REFRESH_MS);
        }
      };
      void poll();
    },
    stop() {
      stopped = true; generation++;
      clearTimeout(timer); controller?.abort();
    },
  };
}
