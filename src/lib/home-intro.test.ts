import { test } from 'node:test';
import assert from 'node:assert/strict';
import { INTRO_TIMEOUT, homeIntroScript, playsIntro } from './home-intro.ts';

const load = { reduced: false, supported: true, arriving: false, hash: '' };

test('a fresh load of the Home opens in the circle', () => {
  assert.equal(playsIntro(load), true);
});

test('no intro with reduced motion or without View Transitions', () => {
  assert.equal(playsIntro({ ...load, reduced: true }), false);
  assert.equal(playsIntro({ ...load, supported: false }), false);
});

test('no second circle when the page arrives through the page transition', () => {
  assert.equal(playsIntro({ ...load, arriving: true }), false);
});

test('a link to a section goes straight to it', () => {
  assert.equal(playsIntro({ ...load, hash: '#contact' }), false);
});

function run(overrides: { reduced?: boolean; pageReveal?: string } = {}) {
  const root = { dataset: { ...(overrides.pageReveal === undefined ? {} : { pageReveal: overrides.pageReveal }) } as Record<string, string> };
  const timers: [() => void, number][] = [];
  new Function('document', 'matchMedia', 'location', 'setTimeout', homeIntroScript())(
    { documentElement: root, startViewTransition() {} },
    () => ({ matches: overrides.reduced ?? false }),
    { hash: '' },
    (callback: () => void, ms: number) => timers.push([callback, ms]),
  );
  return { root, timers };
}

test('the inline script covers the page and always lets go of it', () => {
  const { root, timers } = run();
  assert.equal(root.dataset.homeIntro, '');
  assert.equal(timers[0][1], INTRO_TIMEOUT);
  timers[0][0]();
  assert.equal('homeIntro' in root.dataset, false);
});

test('the inline script leaves the page alone when the intro does not play', () => {
  assert.equal('homeIntro' in run({ reduced: true }).root.dataset, false);
  assert.equal('homeIntro' in run({ pageReveal: '' }).root.dataset, false);
});
