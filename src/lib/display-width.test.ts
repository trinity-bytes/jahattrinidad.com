import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { displayWidth } from './display-width.ts';

const near = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 0.05, `${actual} is not near ${expected}`);

test('the width of a name matches what Figma measures on the boards', () => {
  near(displayWidth('Viora'), 1037 / 425);
  near(displayWidth('Tranqui'), 1186 / 340);
  near(displayWidth('Bionutricel catalog'), 1311 / 147);
});

test('an accented letter is as wide as its base letter', () => {
  assert.equal(displayWidth('Sobre mí'), displayWidth('Sobre mi'));
});

test('every project title only has characters the table knows', () => {
  const folder = 'src/content/projects';
  for (const file of readdirSync(folder, { recursive: true, encoding: 'utf8' }).filter((name) => name.endsWith('.mdx'))) {
    const title = readFileSync(`${folder}/${file}`, 'utf8').match(/^title: ["']?(.*?)["']?$/m)?.[1];
    assert.ok(title, `${file} has no title`);
    assert.doesNotThrow(() => displayWidth(title), `${file}: ${title}`);
  }
});

test('an unknown character stops the build instead of breaking a cover', () => {
  assert.throws(() => displayWidth('Mink→a'), /→/);
});
