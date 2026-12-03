import type { Locale } from './content';

const DEFAULT_LOCALE: Locale = 'en';

interface Localizable {
  id: string;
  data: { lang: Locale; translationKey?: string };
}

/**
 * The entries a locale lists: its own translations, plus every English entry
 * that has no translation in that locale. A translation is matched to its
 * English original by `translationKey`; an English entry without one is never
 * translated, so it is always listed. Order is kept.
 */
export function withEnglishFallback<E extends Localizable>(entries: E[], lang: Locale): E[] {
  const translated = new Set(
    entries.filter((e) => e.data.lang === lang && e.data.translationKey).map((e) => e.data.translationKey)
  );
  return entries.filter(
    (e) =>
      e.data.lang === lang ||
      (lang !== DEFAULT_LOCALE && e.data.lang === DEFAULT_LOCALE && !(e.data.translationKey && translated.has(e.data.translationKey)))
  );
}
