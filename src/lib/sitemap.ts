/**
 * `lastmod` for the sitemap, read from the built page: the `dateModified` its own schema.org graph
 * declares (`updatedDate` in the entry). A page that declares no update gets none: search engines
 * stop trusting a sitemap whose dates are guesses, such as the build date.
 */
export function lastModified(html: string): string | undefined {
  const graph = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];
  return graph?.match(/"dateModified":"(\d{4}-\d{2}-\d{2})"/)?.[1];
}
