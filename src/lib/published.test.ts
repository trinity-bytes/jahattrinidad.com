import assert from 'node:assert/strict';
import { test } from 'node:test';
import { latestAndRest } from './published.ts';

const article = (title: string, date: string) => ({ kind: 'article' as const, title, date: new Date(date) });
const external = (title: string, date: string) => ({ kind: 'external' as const, title, date: new Date(date) });
const titles = (items: { title: string }[]) => items.map(({ title }) => title);

test('the featured card is the latest article, even when a post on another site is newer', () => {
  const { latest } = latestAndRest([article('old', '2026-09-18'), article('new', '2026-12-02')], [external('award', '2026-12-20')], 4);
  assert.equal(latest?.title, 'new');
});

test('everything else is one list, newest first, whatever the source', () => {
  const { rest } = latestAndRest(
    [article('new', '2026-12-02'), article('old', '2026-09-18')],
    [external('older post', '2026-01-10'), external('award', '2026-12-20')],
    4
  );
  assert.deepEqual(titles(rest), ['award', 'old', 'older post']);
});

test('the list stops at the limit, and the featured article does not count', () => {
  const { latest, rest } = latestAndRest([article('a', '2026-05-01'), article('b', '2026-04-01'), article('c', '2026-03-01')], [], 1);
  assert.equal(latest?.title, 'a');
  assert.deepEqual(titles(rest), ['b']);
});

test('without articles there is no featured card and the list keeps the external posts', () => {
  const { latest, rest } = latestAndRest([], [external('award', '2026-12-20')], 4);
  assert.equal(latest, undefined);
  assert.deepEqual(titles(rest), ['award']);
});

test('the Notes page asks for no limit and gets the whole list', () => {
  const many = ['01', '02', '03', '04', '05', '06', '07'].map((month) => article(month, `2026-${month}-01`));
  assert.deepEqual(titles(latestAndRest(many, []).rest), ['06', '05', '04', '03', '02', '01']);
});
