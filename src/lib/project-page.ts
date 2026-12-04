/**
 * Which projects get a page, kept apart from `content.ts` so the rule can be
 * unit-tested without `astro:content`. Callers reach it through `content.ts`.
 */

interface ProjectPageData {
  tier: 'case-study' | 'project' | 'experiment';
  page?: unknown;
}

/** Whether a project entry is routed to a page (see `projectRoutes`). The one rule for routes, hreflang and Home cards. */
export function hasProjectPage(data: ProjectPageData): boolean {
  return data.tier === 'case-study' || (data.tier === 'project' && Boolean(data.page));
}

/**
 * The Home Work cards: the first three featured projects that have a page,
 * then the ones kept off the Home (`homeFeatured: false`, the Garden), which
 * Work.astro subtracts from its "see all" count. Card-only entries never get a
 * Home card, since their link would point at a page that is not built.
 */
export function homeWorkProjects<T extends { data: ProjectPageData & { homeFeatured: boolean } }>(featured: T[]): T[] {
  return [
    ...featured.filter((project) => project.data.homeFeatured && hasProjectPage(project.data)).slice(0, 3),
    ...featured.filter((project) => !project.data.homeFeatured),
  ];
}
