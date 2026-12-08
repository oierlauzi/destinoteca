// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { defaults, decode } from '../src/lib/params';
import { aesysVallecas } from '../src/lib/replicas/aesys-vallecas/def';
import impl, { present, truncate, renderToString } from '../src/lib/replicas/aesys-vallecas';
import { getReplica } from '../src/lib/replicas/registry';
import { ManualTicker } from '../src/lib/player/ticker';
import { helveticaWidth } from '../src/lib/hardware/fonts/helvetica';
import type { View } from '../src/lib/model';
const view: View = { now: 0, timeZone: 'Europe/Madrid', services: [], total: 0, notices: [], placement: { platforms: [], cycle: false } };
describe('Vallecas platform display', () => {
 it('loads and decodes its public frame', async () => {
  expect(await getReplica(aesysVallecas.id)!.load()).toBe(impl);
  expect(decode(aesysVallecas.frame!, new URLSearchParams('linea=C2&unknown=x')).line).toBe('C2');
 });
 it('truncates the destination without squeezing or scrolling it', () => {
  expect(truncate('Sol')).toBe('Sol');
  const long = truncate('Chamartín-Príncipe Pío');
  expect(long.endsWith('...')).toBe(true);
  expect(helveticaWidth(long, 38, true) * 1.18).toBeLessThanOrEqual(410);
 });
 it('presents expected departure time and only supplied stopping calls', () => {
  expect(present(view)).toMatchObject({ destination: '', minutes: '', stops: '' });
  expect(present({ ...view, services: [{ id: 'a', line: { name: 'C2' }, destination: { name: 'Sol' },
    here: { departure: { scheduled: 120000, estimated: 480000 } }, callsAfter: [
      { place: { name: 'Atocha' } }, { place: { name: 'Skip' }, status: 'skipped' }, { place: { name: 'Cancel' }, status: 'cancelled' },
    ] }] })).toMatchObject({ destination: 'Sol', minutes: '8', stops: 'Atocha' });
 });
 it('uses green for C2, red for C7 and escapes arbitrary content', () => {
  expect(renderToString({ line: 'C2' })).toContain('#269f44');
  expect(renderToString({ line: 'C7' })).toContain('#ee2235');
  expect(renderToString({ stops: '<script>bad</script>' })).toContain('&lt;script&gt;');
 });
 it('scrolls only the stops right to left, preserves phase on refresh and cleans up', () => {
  const host = document.createElement('div'); const ticker = new ManualTicker();
  const mounted = impl.mount(host, {}, { ticker });
  const frame = defaults(aesysVallecas.frame!);
  mounted.setFrame(frame); ticker.advance(1000);
  const destination = host.querySelectorAll('text')[1]!.outerHTML;
  const before = host.querySelector('[data-stops]')!.getAttribute('transform');
  ticker.advance(1000);
  const after = host.querySelector('[data-stops]')!.getAttribute('transform');
  expect(before).not.toBe(after);
  expect(host.querySelectorAll('text')[1]!.outerHTML).toBe(destination);
  mounted.setFrame({ ...frame, minutes: '7' });
  expect(host.querySelector('[data-stops]')!.getAttribute('transform')).toBe(after);
  expect(host.querySelectorAll('svg[role="img"]')).toHaveLength(1);
  mounted.destroy(); ticker.advance(1000); expect(host.children).toHaveLength(0);
 });
});
// One-time before/after comparison is run separately; no machine-local fixture belongs in the suite.

it('keeps LED defects fixed across content updates, exports and live option changes', () => {
 const frame = defaults(aesysVallecas.frame!);
 const options = { deadOn: 2, deadOff: 4, deadSeed: 17 };
 expect(renderToString(frame)).toBe(renderToString(frame, defaults(aesysVallecas.options)));
 const host = document.createElement('div'); const ticker = new ManualTicker();
 const mounted = impl.mount(host, {}, { ticker });
 mounted.setFrame(frame); ticker.advance(1000);
 const position = host.querySelector('[data-stops]')!.getAttribute('transform');
 mounted.setOptions(options);
 const faults = host.querySelector('[data-defects]')!.outerHTML;
 expect(host.querySelector('[data-stops]')!.getAttribute('transform')).toBe(position);
 const exported = document.createElement('div'); exported.innerHTML = renderToString(frame, options);
 expect(exported.querySelector('[data-defects]')!.outerHTML).toBe(faults);
 mounted.setFrame({ ...frame, minutes: '3' }); ticker.advance(1000);
 expect(host.querySelector('[data-defects]')!.outerHTML).toBe(faults);
 mounted.setOptions({ ...options, deadSeed: 18 });
 expect(host.querySelector('[data-defects]')!.outerHTML).not.toBe(faults);
 mounted.setOptions({}); expect(host.querySelector('[data-defects]')).toBeNull();
 mounted.destroy();
 expect(decode(aesysVallecas.options, new URLSearchParams('deadon=2&deadoff=4&deadseed=17'))).toMatchObject(options);
});


it('draws distinct seeded dark rows and columns independently of individual pixel faults', () => {
 const host = document.createElement('div');
 const frame = defaults(aesysVallecas.frame!);
 const options = { deadRows: 3, deadColumns: 4, deadSeed: 42 };
 host.innerHTML = renderToString(frame, options);
 const rows = [...host.querySelectorAll('[data-dead-row]')];
 const columns = [...host.querySelectorAll('[data-dead-column]')];
 expect(new Set(rows.map(r => r.getAttribute('y'))).size).toBe(3);
 expect(new Set(columns.map(r => r.getAttribute('x'))).size).toBe(4);
 expect(rows.every(r => r.getAttribute('width') === '730' && r.getAttribute('height') === '2')).toBe(true);
 expect(columns.every(r => r.getAttribute('width') === '2' && r.getAttribute('height') === '146')).toBe(true);
 const positions = rows.map(r => r.getAttribute('y'));
 host.innerHTML = renderToString({ ...frame, stops: 'Different content' }, { ...options, deadRows: 4 });
 expect([...host.querySelectorAll('[data-dead-row]')].slice(0, 3).map(r => r.getAttribute('y'))).toEqual(positions);
 expect(decode(aesysVallecas.options, new URLSearchParams('deadrows=3&deadcols=4')).deadRows).toBe(3);
});
