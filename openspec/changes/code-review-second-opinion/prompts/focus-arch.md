# Focus: structure, patterns and junk

Read prompts/common.md first and follow it.

Your focus is the maintainability of the code (rendering and animation are covered by another
reviewer; mention them only if the problem is structural):

- Spaghetti: oversized components or scripts doing several jobs, tangled control flow, state
  shared through the DOM or globals, duplicated logic across components or the three locale
  views (`src/pages/_views/` and the en/es/pt wrappers).
- Pattern fit for this project: container/presentational split, `src/lib/` vs
  `src/components/ui/` boundary (see CLAUDE.md), single content call site in
  `src/lib/content.ts`, i18n through the Dictionary, link helpers. Flag violations the
  boundary script (`scripts/check-boundaries.mjs`) does not catch.
- Junk: dead code, unused exports, files, styles, CSS custom properties, dictionary keys,
  assets, and dependencies in `package.json`; stale comments; leftover debug code. Verify each
  "unused" claim with a search across `src/`, `scripts/`, `astro.config.*` and content files
  before reporting it.
- Build and tooling: `astro.config.*`, `scripts/*.mjs`, `package.json` scripts: slow or fragile
  steps, checks that can pass while broken.
- Type safety gaps that let a real bug through (e.g. `any`, unchecked casts on DOM queries that
  can return null on some pages).

Write your report to:
reports/structure.md
