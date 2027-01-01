import assert from 'node:assert/strict';
import { test } from 'node:test';
import { WALL, colorBlend, mixAccent, panelAt, releaseTarget, shortestTurn, springStep, toOklch, wrap } from './wall.ts';

test('positions wrap around the ring in both directions', () => {
  assert.deepEqual([0, 1, 2, 3, -1, -4].map((n) => wrap(n, 3)), [0, 1, 2, 0, 2, 2]);
});

test('a turn takes the short way around the ring', () => {
  assert.equal(shortestTurn(0, 2, 3), -1);
  assert.equal(shortestTurn(0, 1, 3), 1);
  assert.equal(shortestTurn(5, 0, 3), 1);
  assert.equal(shortestTurn(-1, 2, 3), 0);
});

test('colors rest on a project and cross in the middle of the turn', () => {
  assert.equal(colorBlend(2), 0);
  assert.equal(colorBlend(2.15), 0);
  assert.equal(colorBlend(2.5), 0.5);
  assert.equal(colorBlend(2.85), 1);
  assert.equal(colorBlend(-0.5), 0.5);
});

test('the accent keeps the exact color of each project at both ends', () => {
  const green = toOklch('#32c86e');
  const yellow = toOklch('#e5bb46');
  assert.deepEqual(mixAccent(green, yellow, 0), [50, 200, 110]);
  assert.deepEqual(mixAccent(green, yellow, 1), [229, 187, 70]);
});

test('yellow reaches blue through green, never through grey', () => {
  const [r, g, b] = mixAccent(toOklch('#e5bb46'), toOklch('#5aa5fa'), 0.5);
  assert.ok(g > r && g > b, `${r} ${g} ${b}`);
  assert.ok(Math.max(r, g, b) - Math.min(r, g, b) > 60);
});

test('the spring reaches its target without passing it', () => {
  let state = { position: -WALL.intro, velocity: 0 };
  let highest = -Infinity;
  for (let i = 0; i < 180; i++) {
    state = springStep(state, 0, 1 / 60);
    highest = Math.max(highest, state.position);
  }
  assert.ok(Math.abs(state.position) < 0.001);
  assert.ok(highest <= 0.001);
});

test('a released drag settles near its throw and never more than two panels away', () => {
  assert.equal(releaseTarget({ position: 0.2, velocity: 0, from: 0 }), 0);
  assert.equal(releaseTarget({ position: 0.4, velocity: 3, from: 0 }), 1);
  assert.equal(releaseTarget({ position: -0.4, velocity: -3, from: 0 }), -1);
  assert.equal(releaseTarget({ position: 4, velocity: 6, from: 0 }), 2);
});

test('a tap finds the panel under it, on the curve and on the flat wall', () => {
  const curved = { focal: 690, centerX: 720, offset: WALL.offset, flat: false };
  assert.equal(panelAt(1100, curved, 0), 0);
  assert.equal(panelAt(550, curved, 0), -1);
  assert.equal(panelAt(1100, curved, 4), 4);
  const flat = { focal: 537.5, centerX: 235, offset: 0, flat: true };
  assert.equal(panelAt(200, flat, 0), 0);
  assert.equal(panelAt(385, flat, -0.5), 0);
});
