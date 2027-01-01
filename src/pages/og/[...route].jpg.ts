/**
 * One social preview JPEG per article and per project, rendered at build time by `src/lib/og.ts`. Every other
 * page uses the default image (`OG_DEFAULT_IMAGE` in `src/lib/seo.ts`).
 */
import type { APIRoute, ImageMetadata } from 'astro';
import dandelion from '../../assets/covers/dandelion.jpg';
import { plainLook, projectLooks } from '../../components/sections/work/looks';
import { entrySlug, ogImagePath, postRoutes, projectRoutes, type Locale } from '../../lib/content';
import { getDictionary, LOCALES } from '../../lib/i18n';
import { formatDate } from '../../lib/format';
import { mixWithWhite, renderArticleCard, renderProjectCard, tokenColor, type ArticleCard, type ProjectCard } from '../../lib/og';

type Card = { article: ArticleCard } | { project: Omit<ProjectCard, 'site'> };

/** `/og/notes/<slug>.jpg` → `notes/<slug>`, the `[...route]` param. */
const routeOf = (path: string) => path.replace(/^\/og\//, '').replace(/\.jpg$/, '');

/** `fsPath` is Astro's own (untyped) path to the image file. */
function fileOf(image: ImageMetadata): string {
  const { fsPath } = image as ImageMetadata & { fsPath?: string };
  if (!fsPath) throw new Error(`No source file for ${image.src}`);
  return fsPath;
}

async function cardsFor(lang: Locale) {
  const t = getDictionary(lang);
  const articles = (await postRoutes(lang)).map(({ props: { entry } }) => {
    const type = entry.data.type === 'essay' ? t.notes.essay : t.notes.tutorial;
    // An article without a cover of its own wears the dandelion of the Notes page.
    const photo = entry.data.cover ? { photo: fileOf(entry.data.cover) } : { photo: fileOf(dandelion), photoFocus: 0.45 };
    const article: ArticleCard = { label: `${type} · ${formatDate(entry.data.publishDate, lang)}`, title: entry.data.title, signature: t.meta.ogSignature, ...photo, artwork: entry.data.shareArtwork && fileOf(entry.data.shareArtwork) };
    return { params: { route: routeOf(ogImagePath('posts', lang, entrySlug(entry))) }, props: { article } as Card };
  });
  const projects = (await projectRoutes(lang)).map(({ props: { entry } }) => {
    const slug = entrySlug(entry);
    if (!entry.data.coverImage) throw new Error(`${slug} has a page but no cover for its share card`);
    // Same eyebrow as the page itself (_views/CaseStudy.astro): project pages are not case studies.
    const label = [entry.data.page ? t.projectPage.eyebrow : t.caseStudy.eyebrow, entry.data.kind].filter(Boolean).join(' · ');
    const own = projectLooks.find((look) => look.slug === (entry.data.translationKey ?? slug));
    const look = own ?? plainLook;
    const project = {
      label,
      name: entry.data.title,
      // The mix of `accentText()` in looks.ts: some accents alone are too dark for small text over a photo.
      accent: own ? mixWithWhite(tokenColor(own.accent), 0.62) : tokenColor('var(--white)'),
      backdrop: fileOf(look.backdrop),
      screen: fileOf(entry.data.coverImage),
      veil: { color: tokenColor(look.veil), opacity: own?.cardVeil ?? look.coverVeil },
    };
    return { params: { route: routeOf(ogImagePath('projects', lang, slug)) }, props: { project } as Card };
  });
  return [...articles, ...projects];
}

export async function getStaticPaths() {
  return (await Promise.all(LOCALES.map(cardsFor))).flat();
}

export const GET: APIRoute = async ({ props, site }) => {
  const card = props as Card;
  const image = 'article' in card ? await renderArticleCard(card.article) : await renderProjectCard({ ...card.project, site: site!.host });
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/jpeg' } });
};
