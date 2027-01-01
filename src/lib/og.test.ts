import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { mixWithWhite, nameLayout, renderArticleCard, renderProjectCard, titlePieces, tokenColor } from './og.ts';

let dir = '';
let blue = '';
let red = '';
before(async () => {
  dir = mkdtempSync(join(tmpdir(), 'og-'));
  blue = join(dir, 'blue.png');
  red = join(dir, 'red.png');
  const flat = (background: { r: number; g: number; b: number }) => sharp({ create: { width: 1440, height: 900, channels: 3, background } }).png();
  await flat({ r: 20, g: 60, b: 200 }).toFile(blue);
  await flat({ r: 200, g: 30, b: 30 }).toFile(red);
});
after(() => rmSync(dir, { recursive: true, force: true }));

const article = () => ({ label: 'Essay · Sep 18, 2026', title: 'Why this site enforces its own architecture', signature: 'Jahat Trinidad · jahattrinidad.com', photo: blue });
const project = () => ({ label: 'Case study · University SaaS', name: 'Viora', site: 'jahattrinidad.com', accent: '#ffffff', backdrop: blue, veil: { color: '#000000', opacity: 0 }, screen: red });

const pixel = async (image: Buffer, left: number, top: number) => [...(await sharp(image).extract({ left, top, width: 1, height: 1 }).raw().toBuffer())];
const assertCard = async (image: Buffer) => {
  const { format, width, height } = await sharp(image).metadata();
  assert.deepEqual({ format, width, height }, { format: 'jpeg', width: 1200, height: 630 });
};

test('both cards are 1200 × 630 JPEGs, however long the text is', async () => {
  await assertCard(await renderArticleCard(article()));
  await assertCard(await renderArticleCard({ ...article(), title: article().title.repeat(6) }));
  await assertCard(await renderProjectCard(project()));
  await assertCard(await renderProjectCard({ ...project(), name: 'Bionutricel catalog' }));
});

test("an article's photo shows on the right and melts into the green under the title", async () => {
  const image = await renderArticleCard(article());
  const [r, g, b] = await pixel(image, 1190, 300);
  assert.ok(b! > 150 && r! < 60, `right edge should be the photo, got rgb(${r}, ${g}, ${b})`);
  const [lr, lg, lb] = await pixel(image, 20, 300);
  assert.ok(lg! > lb! && lb! < 40, `left edge should be the green, got rgb(${lr}, ${lg}, ${lb})`);
});

test('an article with artwork of its own fills the whole card with it, without the green fade on top', async () => {
  const image = await renderArticleCard({ ...article(), artwork: red });
  for (const left of [20, 1190]) {
    const [r, g, b] = await pixel(image, left, 480);
    assert.ok(r! > 190 && g! < 45 && b! < 45, `x ${left} should be the artwork untouched, got rgb(${r}, ${g}, ${b})`);
  }
  const { channels } = await sharp(image).extract({ left: 64, top: 128, width: 600, height: 200 }).stats();
  assert.ok(channels[1]!.max > 240, 'the title is still written over it');
});

test("a project's screen rises from the bottom edge over its own backdrop", async () => {
  const image = await renderProjectCard(project());
  const [r, , b] = await pixel(image, 600, 600);
  assert.ok(r! > 150 && b! < 80, 'the screen covers the bottom centre');
  const [er, , eb] = await pixel(image, 20, 300);
  assert.ok(eb! > 150 && er! < 80, 'the backdrop shows at the sides');
});

test('a name fills the card without leaving its margins, and rises when a letter hangs below the line', () => {
  assert.equal(nameLayout('Viora').size, 270);
  const long = nameLayout('Bionutricel catalog');
  assert.ok(long.size < 135 && long.width <= 1072.01, `${long.size} px, ${long.width} wide`);
  for (const name of ['Viora', 'Tranqui', 'ASM8', 'trama']) assert.ok(nameLayout(name).top >= 100, `${name} touches the label: its letters start at ${nameLayout(name).top}`);
  assert.ok(nameLayout('Grayscale Studio').gap / nameLayout('Grayscale Studio').size > nameLayout('Viora').gap / 270);
});

test('colors come from tokens.css, through any alias', () => {
  assert.equal(tokenColor('var(--project-minka)'), '#32c86e');
  assert.equal(tokenColor('var(--veil-minka)'), '#0a200b');
  assert.match(tokenColor('var(--project-viora)'), /^#[0-9a-f]{6}$/);
  assert.throws(() => tokenColor('var(--missing)'), /--missing/);
  assert.equal(mixWithWhite('#000000', 0.6), '#666666');
});

test('a title keeps compound words whole and never leaves a short word alone at the end', () => {
  assert.deepEqual(titlePieces('With a zero-dependency script'), ['With', 'a', 'zero-dependency\u00a0script']);
  assert.deepEqual(titlePieces('One'), ['One']);
  assert.deepEqual(titlePieces('Two words'), ['Two', 'words']);
});
