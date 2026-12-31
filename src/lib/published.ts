/** Notes on the Home: the latest article is featured, and everything else is one list with the posts on other sites. */
import type { ImageMetadata } from 'astro';
import type { Locale } from './content';

export interface PublishedArticle {
  kind: 'article';
  title: string;
  description: string;
  type: 'essay' | 'tutorial';
  /** The article's own language: an untranslated one links to its English page. */
  lang: Locale;
  date: Date;
  readingTime: number;
  href: string;
  cover?: ImageMetadata;
}
export interface PublishedElsewhere {
  kind: 'external';
  title: string;
  source: 'linkedin';
  url: string;
  date: Date;
  contentLang: Locale;
}
export interface Published {
  latest: PublishedArticle | undefined;
  rest: (PublishedArticle | PublishedElsewhere)[];
}

interface Dated {
  date: Date;
}

export function latestAndRest<A extends Dated, E extends Dated>(
  articles: A[],
  external: E[],
  /** How many entries the list shows, without the featured one. */
  limit: number
): { latest: A | undefined; rest: (A | E)[] } {
  const newestFirst = (a: Dated, b: Dated) => b.date.getTime() - a.date.getTime();
  const [latest, ...older] = [...articles].sort(newestFirst);
  return { latest, rest: [...older, ...external].sort(newestFirst).slice(0, limit) };
}
