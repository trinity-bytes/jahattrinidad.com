import assert from 'node:assert/strict';
import { test } from 'node:test';
import { jsonLdGraph } from './seo.ts';
import { lastModified } from './sitemap.ts';

const page = (node: Record<string, unknown>) =>
  `<head><script type="application/ld+json">${jsonLdGraph([{ '@type': 'Person' }, node])}</script></head>`;

test('a page that declares an update gets that date', () => {
  const html = page({ '@type': 'BlogPosting', datePublished: '2026-12-02', dateModified: '2026-12-03' });
  assert.equal(lastModified(html), '2026-12-03');
});

test('a page without a declared update gets no date, not its publish date', () => {
  assert.equal(lastModified(page({ '@type': 'CreativeWork', datePublished: '2026-11-14' })), undefined);
});

test('a date written in the text of the page does not count', () => {
  assert.equal(lastModified('<p>"dateModified":"2026-01-01"</p>'), undefined);
});
