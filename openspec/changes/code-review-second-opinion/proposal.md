# Code review, second opinion (2026-12-04)

> Status: **complete.** All eight findings fixed on 2026-12-04 (`402e822`..`8311c51`), checked by the owner on a phone and released in `v1.15.3`; evidence per task in `tasks.md`. Reviewed commit: `03fefcf` on `develop`. Everything needed to do the fixes is in this folder, in `CLAUDE.md` and in `odd/tasks/code-audit-fixes.md`; nothing depends on Engram or on a previous session.

## Why

A first code audit ran on 2026-12-04, and its fixes were committed on `develop` (`44d19ba`..`03fefcf`). Its record is `odd/tasks/code-audit-fixes.md`: what was fixed, and what was **dropped after measuring** (S4, S5, S6, responsive cover widths, moving the `en` dictionary). The owner asked for a second, independent review by other models, for a different perspective. The owner's request for both audits (verbatim):

> "audita el codigo del proyecto. busca cuellos de botella. codigo espaguetti. mejoras de patrones y limpieza de basura innecesaria. pon especial atencion a cosas relacionadas al renerizado y animaciones para prevenir mas errores como el que arreglamos hace poco."

The "error we fixed recently" was a flicker of raster tiles in the mobile hero intro, fixed by moving scroll-linked motion to native scroll timelines instead of writing styles from the main thread on every frame.

## How the review ran

Two read-only reviewers (Gentle Shell on pi 1.8.0, model `openai/gpt-6.2-astra`, high reasoning), launched in Herdr panes, one per focus:

- **Rendering and motion** (`prompts/focus-render.md`) → `reports/render.md`.
- **Structure, patterns and junk** (`prompts/focus-arch.md`) → `reports/structure.md`.

Both got `prompts/common.md`: the project rules in `CLAUDE.md`, the first audit's record, and the instruction not to re-propose a dropped item without new evidence. None was re-proposed. The structure reviewer delegated part of its file exploration to a `gpt-6.1-sol` (medium) subagent; it wrote the report itself.

The reports are kept verbatim. After they came back, the orchestrating session (Claude) checked each finding against the source at `03fefcf`; the "Checked" column below is that check, not the reviewers' claim.

## Findings

| ID | Finding | Severity | Checked at `03fefcf` | Effort |
|---|---|---|---|---|
| R1 | Reopening the mobile menu during its 320 ms close leaves the menu open with a transparent scrim | medium | **Confirmed.** Reviewer reproduced it in Chromium 390×844 (scrim opacity 0 with `aria-expanded="true"`). Source: `Nav.astro:158-161` cancels only `closing` (the sheet); the scrim animation (`:174`, `fill: 'forwards'`) is never kept or cancelled, and the cleanup in `:176-182` is skipped because `closing !== done`. | S |
| R2 | Turning on reduced motion while the hero intro waits for image decode does not cancel the intro | medium (rare trigger) | **Confirmed in source, not measured.** `Hero.astro:496-498` awaits decode (≤500 ms), then builds the GSAP timeline outside the `gsap.matchMedia()` context; the cleanup at `:622-629` does not own or kill that timeline. | M |
| A1 | Home Work cards build hrefs without the route rule, so a featured card-only project would link to a page that is never built | medium (latent) | **Confirmed, latent.** `Home.astro:75-87` maps every featured project to `entryPath(...)`; `content.ts:148` `hasProjectPage` is the rule routes use. `homeFeatured` defaults to `true` (`content.config.ts:19`). Today all featured projects are `case-study`, so no broken link exists yet. | S |
| A2 | The contact chat can stay "busy" forever if the submit request or its body stalls | medium | **Confirmed.** `chat-client.ts:~307` `fetch(SUBMIT_URL, …)` has no `signal`/deadline; `response.json()` (~`:322`) neither. | S |
| A3 | The mobile menu picks a profile's icon by its display label, so renaming a label silently drops the link | medium | **Confirmed.** `Nav.astro:32-35` maps `GitHub/LinkedIn/…` labels to icons; `:69-71` renders nothing when the lookup fails. `links.json` already has an `icon` field, used by `_views/Links.astro`. | S |
| A4 | `check-boundaries.mjs` reads only the frontmatter of `.astro` files, so imports in `<script>` blocks are never checked | medium (tooling) | **Confirmed by the reviewer** (`check-boundaries.mjs:174-188, 238-269`); no violation exists today. | M |
| A5 | `check-links.mjs` passes an external link without the ↗ icon or `rel`, and treats `//host/path` as internal | low (tooling) | **Confirmed.** `check-links.mjs:49-58` checks target, → arrow and new-tab note only; `kind()` at `:31-36` returns `'in'` for `//…`. | S |
| A6 | Six dictionary keys are declared and translated but never read | low | **Confirmed.** `nav.menuLinks` and `caseStudy.{problem,features,decisions,mistakes,growth}Heading`: zero uses outside `src/lib/i18n.ts` and `src/lib/dictionaries/`; no dynamic key lookup exists. | S |

Not found by either reviewer: a return of the mobile raster flicker, per-frame style writes, listeners re-registered per navigation (the site uses cross-document view transitions, not the Astro client router), or a new image/font loading defect. Coverage lists are under "Checked and fine" in each report.

## Decisions

| # | Decision | Rejected alternative | Why |
|---|---|---|---|
| D1 | Fix order: R1, A3, A1 (visitor-facing, small), then A2, then A4-A6 (tooling and junk), R2 last | Severity order only | R2's trigger (toggling the OS setting during a ≤500 ms wait) is very rare and its fix is the riskiest; the first three are small and visible |
| D2 | Keep the approved motion and timings; the fixes change state handling only | Redesigning the menu close or the intro | `CLAUDE.md`: code implements approved boards only |
| D3 | A1 filters with the existing `hasProjectPage` rule from `src/lib/content.ts` (export a helper there if needed) | A second rule in `Home.astro` | `CLAUDE.md`: `content.ts` is the one seam for content rules |
| D4 | A2 does not retry automatically after the deadline | Auto-retry | The endpoint may already have received the message; the existing failure flow (retry, copy) is the recovery |
| D5 | A6 removes the keys from the `Dictionary` interface and from `en`, `es.ts`, `pt.ts` together | Leaving them | A missing key is a type error by design, so all three change in one commit |

## Open questions

None for the owner. R2's fix direction (an "active" flag checked after decode, plus restoring intro-owned inline styles on cancel) should be checked against GSAP's `matchMedia` context behaviour before writing it; see `reports/render.md`, R2.
