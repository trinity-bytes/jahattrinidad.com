import assert from 'node:assert/strict';
import { test } from 'node:test';
import { projectMeta } from './project-meta.ts';

const labels = { solo: 'Solo', teamOf: (size: number) => `Team of ${size}` };

test('the card line joins kind, team and dates, and the dot stays with the text before it', () => {
  assert.equal(projectMeta({ kind: 'University SaaS', team: { size: 5, solo: false }, timeframe: '2026' }, labels), 'University SaaS\u00a0· Team of 5\u00a0· 2026');
});

test('work done alone says so instead of "Team of 1"', () => {
  assert.equal(projectMeta({ kind: 'Personal product', team: { size: 1, solo: true } }, labels), 'Personal product\u00a0· Solo');
});

test('missing parts leave no stray dots, and nothing at all gives no line', () => {
  assert.equal(projectMeta({ kind: 'Game' }, labels), 'Game');
  assert.equal(projectMeta({}, labels), undefined);
});
