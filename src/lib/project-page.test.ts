import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hasProjectPage, homeWorkProjects } from './project-page.ts';

const entry = (id: string, tier: 'case-study' | 'project' | 'experiment', extra: { page?: object; homeFeatured?: boolean } = {}) => ({
  id,
  data: { tier, page: extra.page, homeFeatured: extra.homeFeatured ?? true },
});

test('a page exists for every case study and for projects that carry a page', () => {
  assert.equal(hasProjectPage(entry('a', 'case-study').data), true);
  assert.equal(hasProjectPage(entry('b', 'project', { page: {} }).data), true);
  assert.equal(hasProjectPage(entry('c', 'project').data), false);
  assert.equal(hasProjectPage(entry('d', 'experiment').data), false);
});

test('Home keeps three cards that all have a page, skipping card-only entries ranked first', () => {
  const featured = [
    entry('card-only', 'project'),
    entry('one', 'case-study'),
    entry('garden', 'case-study', { homeFeatured: false }),
    entry('two', 'project', { page: {} }),
    entry('experiment', 'experiment'),
    entry('three', 'case-study'),
    entry('four', 'case-study'),
  ];
  assert.deepEqual(homeWorkProjects(featured).map((project) => project.id), ['one', 'two', 'three', 'garden']);
});

test('entries kept off the Home cards still follow them, so Work can subtract them from its count', () => {
  const featured = [entry('one', 'case-study'), entry('garden', 'case-study', { homeFeatured: false })];
  assert.deepEqual(homeWorkProjects(featured).map((project) => project.id), ['one', 'garden']);
});
