import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { renderOgCard } from './og.ts';

const card = {
  label: 'Essay · Sep 18, 2026',
  title: 'Why this site enforces its own architecture with a zero-dependency script',
  signature: 'Jahat Trinidad · jahattrinidad.com',
};

test('a page card is a 1200 × 630 JPEG', async () => {
  const image = await renderOgCard(card);
  const meta = await sharp(image).metadata();
  assert.equal(meta.format, 'jpeg');
  assert.equal(meta.width, 1200);
  assert.equal(meta.height, 630);
});

test('a title too long for three lines still renders at the same size', async () => {
  const image = await renderOgCard({ ...card, title: card.title.repeat(4) });
  const meta = await sharp(image).metadata();
  assert.equal(meta.width, 1200);
  assert.equal(meta.height, 630);
});

test("a card with its own background is composited over that image, not the template's", async () => {
  // A flat blue cover: no pixel of the mist-and-hill template is this colour.
  const dir = mkdtempSync(join(tmpdir(), 'og-'));
  const background = join(dir, 'cover.png');
  await sharp({ create: { width: 1536, height: 1024, channels: 3, background: { r: 20, g: 60, b: 200 } } }).png().toFile(background);
  try {
    const image = await renderOgCard({ ...card, background });
    // Bottom-right corner: clear of the text and of the cream scrim on the left.
    const { data } = await sharp(image).extract({ left: 1150, top: 580, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true });
    const [r, g, b] = data;
    assert.ok(b > 150 && r < 80, `expected the cover's blue, got rgb(${r}, ${g}, ${b})`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
