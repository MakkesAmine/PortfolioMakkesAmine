import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PATH } from '../../src/data/path';
import { PROJECTS, TOOLS, serves } from '../../src/data/projects';
import { SHELVES } from '../../src/data/tools';
import { KINDS } from '../../src/threads/scenes';
import type { Text } from '../../src/data/types';
import { link, say } from '../../src/i18n';

/** Every text of an object, with the way to it. */
function texts(o: unknown, way = ''): [string, Text][] {
  if (!o || typeof o !== 'object') return [];
  if ('en' in o && 'fr' in o) return [[way, o as Text]];
  return Object.entries(o).flatMap(([k, v]) => texts(v, `${way}/${k}`));
}
/** The figures of a sentence, written the same way in both languages. */
const figures = (s: string) => (s.match(/\d[\d.,\u00a0 ]*\d|\d/g) ?? []).map((f) => f.replace(/[\u00a0 ]/g, '')).sort();
const english = (s: string) => figures(s.replace(/(\d),(?=\d{3})/g, '$1'));
const french = (s: string) => figures(s.replace(/(\d)[ \u00a0](?=\d{3})/g, '$1').replace(/(\d),(?=\d)/g, '$1.'));

describe.each(PROJECTS.map((p) => [p.name, p] as const))('%s', (_, p) => {
  it('says everything in both languages', () => {
    for (const [way, t] of texts(p)) expect(!!t.en.trim(), way).toBe(!!t.fr.trim());
  });
  it('gives the same figures in both languages', () => {
    for (const [way, t] of texts(p)) expect(french(t.fr), way).toEqual(english(t.en));
  });
  it('has its pictures, at least six', () => {
    expect(p.shots.length).toBeGreaterThanOrEqual(6);
    for (const s of p.shots) expect(existsSync(`src/assets/projects/${s.image}.webp`), s.image).toBe(true);
  });
  it('has a figure, and tools that are on a shelf', () => {
    expect(KINDS[p.scene]).toBeDefined();
    const known = SHELVES.flatMap((s) => s.tools);
    for (const t of p.tools) expect(known, t).toContain(t);
  });
  it('admits its limits and says where its figures come from', () => {
    expect(p.study.limits.length).toBeGreaterThanOrEqual(3);
    expect(p.study.measures.length).toBeGreaterThanOrEqual(3);
    expect(p.study.setting.en.length).toBeGreaterThan(40);
  });
});

it('keeps one address per project', () => { expect(new Set(PROJECTS.map((p) => p.slug)).size).toBe(PROJECTS.length); });
it('only shows tools that serve somewhere', () => { for (const s of TOOLS) for (const t of s.tools) expect(serves(t).length).toBeGreaterThan(0); });
it('goes on after the degree', () => { expect(PATH.at(-1)!.kind).toBe('next'); expect(PATH.at(-2)!.kind).toBe('now'); });
it('never cuts a French line before a colon or inside a number', () => {
  expect(say({ en: '', fr: 'Fin : 9 003 lignes à 95 % « ici »' }, 'fr')).toBe('Fin\u00a0: 9\u00a0003 lignes à 95\u00a0% «\u00a0ici\u00a0»');
});
it('puts French under /fr/', () => { expect([link('en'), link('fr'), link('fr', '/work/fleetly/')]).toEqual(['/', '/fr/', '/fr/work/fleetly/']); });
