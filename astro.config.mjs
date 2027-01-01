import { readFileSync, renameSync, rmdirSync } from 'node:fs';
import { defineConfig, fontProviders } from 'astro/config';
import theme from './src/styles/shiki-theme.json' with { type: 'json' };
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { lastModified } from './src/lib/sitemap.ts';

// Preserve code-fence titles on the highlighted pre element.
const fenceTitle = {
  name: 'fence-title',
  pre(node) {
    const raw = this.options.meta?.__raw;
    const match = typeof raw === 'string' && raw.match(/(?:^|\s)title=(?:"([^"]*)"|'([^']*)')/);
    if (match) node.properties['data-title'] = match[1] ?? match[2];
  },
};

// Astro writes only the root error page as 404.html; a translated one comes out as es/404/index.html.
// Cloudflare looks for es/404.html (wrangler.jsonc, not_found_handling).
const translatedErrorPages = {
  name: 'translated-error-pages',
  hooks: {
    'astro:build:done': ({ dir }) => {
      for (const locale of ['es', 'pt']) {
        renameSync(new URL(`${locale}/404/index.html`, dir), new URL(`${locale}/404.html`, dir));
        rmdirSync(new URL(`${locale}/404/`, dir));
      }
    },
  },
};

export default defineConfig({
  site: 'https://jahattrinidad.com',
  output: 'static', // no adapter, no SSR
  trailingSlash: 'always', // D11 — explicit, not inferred
  build: { format: 'directory' },

  i18n: {
    locales: ['en', 'es', 'pt'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
    // fallback: MUST NOT be configured — see design.md §10
  },

  integrations: [
    mdx(),
    translatedErrorPages,
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en-US', es: 'es', pt: 'pt-BR' } },
      // Runs after the pages are written, so each one can be asked for its own date.
      serialize(item) {
        const page = new URL(`./dist${new URL(item.url).pathname}index.html`, import.meta.url);
        const lastmod = lastModified(readFileSync(page, 'utf8'));
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],

  markdown: { shikiConfig: { theme, transformers: [fenceTitle] } },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Epilogue',
      cssVariable: '--font-epilogue',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          { weight: 500, style: 'normal', src: ['./src/assets/fonts/epilogue/epilogue-500.woff2'] },
          { weight: 600, style: 'normal', src: ['./src/assets/fonts/epilogue/epilogue-600.woff2'] },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Hanken Grotesk',
      cssVariable: '--font-hanken',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          { weight: 400, style: 'normal', src: ['./src/assets/fonts/hankengrotesk/hankengrotesk-400.woff2'] },
          { weight: 500, style: 'normal', src: ['./src/assets/fonts/hankengrotesk/hankengrotesk-500.woff2'] },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Mono',
      cssVariable: '--font-plex-mono',
      fallbacks: ['monospace'],
      options: {
        variants: [
          { weight: 400, style: 'normal', src: ['./src/assets/fonts/ibmplexmono/ibmplexmono-regular.woff2'] },
          { weight: 500, style: 'normal', src: ['./src/assets/fonts/ibmplexmono/ibmplexmono-medium.woff2'] },
          { weight: 400, style: 'italic', src: ['./src/assets/fonts/ibmplexmono/ibmplexmono-italic.woff2'] },
        ],
      },
    },
  ],
});
