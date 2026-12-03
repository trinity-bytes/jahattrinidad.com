import assert from 'node:assert/strict';
import { test } from 'node:test';
import { withEnglishFallback } from './post-locale.ts';

const entry = (id: string, lang: 'en' | 'es' | 'pt', translationKey?: string) => ({ id, data: { lang, translationKey } });

const en = entry('rsa-rumor', 'en', 'rsa-rumor');
const es = entry('es/rsa-rumor', 'es', 'rsa-rumor');
const enOnly = entry('why-a-boundary-checker', 'en', 'why-a-boundary-checker');
const enNoKey = entry('loose-note', 'en');

test('a locale lists its own translation instead of the English original', () => {
  const ids = withEnglishFallback([en, es, enOnly], 'es').map((e) => e.id);
  assert.deepEqual(ids, ['es/rsa-rumor', 'why-a-boundary-checker']);
});

test('a locale without a translation lists the English original', () => {
  const ids = withEnglishFallback([en, es, enOnly, enNoKey], 'pt').map((e) => e.id);
  assert.deepEqual(ids, ['rsa-rumor', 'why-a-boundary-checker', 'loose-note']);
});

test('English lists only English entries', () => {
  const ids = withEnglishFallback([en, es, enOnly], 'en').map((e) => e.id);
  assert.deepEqual(ids, ['rsa-rumor', 'why-a-boundary-checker']);
});

test('a translation in another locale never leaks into this one', () => {
  const pt = entry('pt/only-pt', 'pt', 'only-pt');
  assert.deepEqual(withEnglishFallback([pt], 'es'), []);
});
