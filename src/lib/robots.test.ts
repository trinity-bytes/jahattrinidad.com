import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const robots = readFileSync(new URL('../../public/robots.txt', import.meta.url), 'utf8');

/** The Disallow rules of one user agent's group, as regular expressions. */
function disallowed(agent: string): RegExp[] {
  const group = robots.split(/\n\s*\n/).find((block) => block.split('\n').includes(`User-agent: ${agent}`)) ?? '';
  return [...group.matchAll(/^Disallow: (\S+)$/gm)].map(
    ([, rule]) => new RegExp(`^${rule.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replaceAll('*', '.*')}`)
  );
}

const blocked = (agent: string, name: string) => disallowed(agent).some((rule) => rule.test(`/_astro/${name}.AbC123_x_Z1yZ.webp`));

test('Google Images skips the decorative layers', () => {
  const decorative = [
    'hill', 'hill-blurred', 'hill-cutout', 'flower', 'flower-blurred', 'flower-cutout',
    'dandelion', 'dandelion-blurred', 'dandelion-cutout', 'parrot-blurred', 'parrot-cutout',
    'viora-backdrop', 'minka-backdrop', 'tranqui-backdrop', 'garden-backdrop',
    'cloud-forest-desktop', 'cloud-forest-tablet', 'cloud-forest-mobile',
    'heart-left', 'heart-right', 'still-small', 'still-wide', 'ferns',
  ];
  for (const name of decorative) assert.ok(blocked('Googlebot-Image', name), `${name} should be blocked`);
});

test('Google Images keeps the photos and screens that say something about the owner', () => {
  const meaningful = [
    'jahat', 'portrait', 'portrait-tree', 'headshot', 'cover', 'parrot', 'pine', 'oxapampa-town', 'upc-choir',
    'hackathon-diploma', 'bionutricel-guide', 'viora', 'minka', 'tranqui', 'nobody-broke-rsa-2048', 'why-a-boundary-checker',
  ];
  for (const name of meaningful) assert.ok(!blocked('Googlebot-Image', name), `${name} should stay indexable`);
});

test('every other crawler can still fetch everything, so pages render in full', () => {
  assert.deepEqual(disallowed('*'), []);
  assert.match(robots, /^User-agent: \*\nAllow: \/$/m);
});
