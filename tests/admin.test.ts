import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

vi.mock('astro:i18n', () => ({ getRelativeLocaleUrl: (_: string, path: string) => `/destinoteca/${path}` }));

const { adminConfig } = await import('@/site/admin');
const config = adminConfig('main', 'https://example.org/destinoteca/');
const models = config.collections[0] as unknown as { field_groups: { fields: Field[] }[]; filter: { value: string[] } };

interface Field {
  name: string;
  label: string;
  options?: { value: string; label: string }[];
  fields?: Field[];
}
const flat = (fields: Field[]): Field[] => fields.flatMap((field) => [field, ...flat(field.fields ?? [])]);
const fields = flat(models.field_groups.flatMap((group) => group.fields));

describe('editing panel', () => {
  it('names every choice in Spanish', () => {
    const choices = fields.flatMap((field) => [field.label, ...(field.options ?? []).map((option) => option.label)]);
    expect(choices.filter((label) => label.startsWith('catalog.'))).toEqual([]);
  });

  it('leaves installations out, whose commented drawings it would spoil', () => {
    expect(models.filter.value).not.toContain('installation');
    expect(fields.find((field) => field.name === 'kind')?.options?.map((option) => option.value)).toEqual(models.filter.value);
  });

  it('runs a pinned script, checked against its hash', () => {
    const page = readFileSync(join(__dirname, '..', 'public', 'admin', 'index.html'), 'utf8');
    expect(page).toMatch(/@sveltia\/cms@\d+\.\d+\.\d+\/dist\/sveltia-cms\.js" integrity="sha384-/);
  });
});
