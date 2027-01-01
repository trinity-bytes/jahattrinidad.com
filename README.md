<div align="center">

# Jahat Trinidad

I design products and build them, from first sketch to working code.

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?logo=gsap&logoColor=black)
![Cloudflare](https://img.shields.io/badge/Cloudflare-F38020?logo=cloudflare&logoColor=white)
![Languages](https://img.shields.io/badge/EN%20%C2%B7%20ES%20%C2%B7%20PT-143B22)

[Live site](https://jahattrinidad.com) · [Work](https://jahattrinidad.com/work/) · [CV](https://jahattrinidad.com/cv/jahat-trinidad-cv-en.pdf)

</div>

![The home page: a moving wall of finished projects behind the portrait](docs/readme/home.webp)

## What's inside

- **A wall of finished work.** The home page opens with a WebGL wall of real projects that changes its color with each one. The page is complete without WebGL, and a pause button is always there.
- **Details in place.** Every featured project opens where it is to show its stack, what I owned and the key decision. One page serves both a recruiter and an engineer.
- **A real place.** The photos are mine, taken in the cloud forest of Oxapampa, Peru. The forest stays; each project borrows its accent from a flower.
- **Three languages.** English, Spanish, and Brazilian Portuguese have localized routes and human translations. A first-visit redirect finds an available counterpart; `translate="no"` helps prevent browser translation from replacing the intended language.
- **A conversational contact form.** A scripted chat guides visitors through the details before they send a message.
- **Stories with substance.** Case studies cover the problem, how it works, and what each decision cost.
- **Made to be shared.** Notes and case studies get generated Open Graph images; the site also publishes an [RSS feed](https://jahattrinidad.com/rss.xml) and sitemap.
- **Motion with an exit.** Page transitions and scroll reveals add movement while respecting reduced-motion preferences; the wall and the background recording start paused for those visitors.
- **A CV in each locale.** The site links to an English, Spanish, or Portuguese PDF for the selected language.

| Work | Project page | Mobile |
| --- | --- | --- |
| ![The Work page, with a flower over its title](docs/readme/work.webp) | ![The Viora project page, in its own color](docs/readme/project.webp) | ![The home page on mobile](docs/readme/mobile.webp) |

![The Notes page, with a dandelion over its title](docs/readme/notes.webp)

## By the numbers

**54 pages built** · **3 locales** · **126 tests** · **8 runtime dependencies**  
Measured from the local production build, Node test run, and `package.json`.

## Run locally

Requires Node.js **22.18.0 or newer** and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Astro. Before submitting a change, run:

```bash
npm run check
```

This runs the architecture boundary checker, Node tests, Astro's diagnostics, a production build, and a check of every link in the built pages. `npm run build` builds separately; `npm run preview` serves that build locally. The static output is written to `dist/`. The Cloudflare configuration in `wrangler.jsonc` serves that directory as static assets, without an Astro adapter or Worker script.

## How it fits together

```mermaid
flowchart LR
    Content["Content collections<br/>MDX + JSON"] --> Schema["Schemas<br/>src/content.config.ts"]
    Schema --> Access["Content access<br/>src/lib/content.ts"]
    Access --> Views["Shared page views<br/>src/pages/_views/"]
    Views --> Routes["Locale route wrappers<br/>en / es / pt"]
    Dictionary["Typed dictionaries"] --> Views
    Routes --> Output["Static HTML + assets"]
```

- **Content boundary.** `src/lib/content.ts` is the single place that calls Astro's collection and rendering APIs. `scripts/check-boundaries.mjs` checks this and keeps portable UI components independent of project-specific helpers. For example, a direct content import from a page fails with:

  ```text
  ✖ src/pages/example.ts:1
      rule  B1 — only src/lib/content.ts may import 'astro:content'
      stmt  import { getCollection } from 'astro:content'
      fix   call the exported functions from src/lib/content.ts instead of importing astro:content directly
  ```
- **Three locales.** English routes are unprefixed; Spanish and Brazilian Portuguese use `/es/` and `/pt/`. UI dictionaries are typed, and translated project entries are linked by `translationKey`. A first-visit redirect prefers an explicit language choice, then browser languages, and only redirects when a counterpart exists. Notes are translated one by one; the ones without a translation are listed in English.
- **Motion with an exit.** GSAP drives scroll reveals and transitions, with Lenis for smooth scrolling. The hero wall is a small WebGL2 renderer of its own, with its math covered by tests.
- **Color by surface.** Semantic tokens use CSS `light-dark()`. The page is light, and a dark surface sets `data-surface="dark"`, so every color inside it resolves on its own.
- **Content and presentation.** Astro content collections validate MDX and JSON at build time. Shared page views are used by thin locale routes; interactive pieces use browser-side scripts rather than a UI framework.

## Project map

```text
src/
  components/       Sections, content components, and portable UI
  content/          Projects, posts, experience, and links
  content.config.ts Collection loaders and schemas
  layouts/          Shared page layouts
  lib/              Content access, translations, paths, and site logic
  pages/            Shared views and locale routes
  styles/           Tokens and global styles
scripts/            Boundary and link checkers, IndexNow
openspec/           Design and implementation decisions
wrangler.jsonc      Cloudflare static assets configuration
```

## Contributing

Read [CLAUDE.md](CLAUDE.md) for the project's detailed conventions. In particular, use the content access functions rather than importing Astro content APIs elsewhere; put UI copy in all three dictionaries; build internal links with the locale-aware path helpers; and use `astro/zod` for schemas. Keep `src/components/ui/` portable and run `npm run check` before handing off changes.

## Design notes

The design is drawn and approved in Figma before it reaches the code. The [Oxapampa direction](openspec/changes/oxapampa-direction/proposal.md) records the current decisions, with the alternatives that were rejected; the [earlier design record](openspec/changes/portfolio-visual-design/proposal.md) keeps what it replaced, and the [implementation proposal](openspec/changes/portfolio-implementation/proposal.md) connects those decisions to the code.
