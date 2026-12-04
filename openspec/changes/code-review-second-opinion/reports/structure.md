# Maintainability review — `develop` at `03fefcf`

## Summary

The first fix I would make is to use the same eligibility rule for Home cards and project routes: today a valid content edit can publish a link to a page the site never builds.
The other visitor-facing risks are a contact form that can stay busy indefinitely and a mobile profile link that disappears when its label is renamed.
Two build checks enforce less than their success implies. Neither larger components nor duplicated locale page bodies emerged as the main maintenance problem.
This was a read-only source review. I did not run a build, `npm run check`, or browser tests; the verification steps below are proposed checks, not observed test results. None of the previously dropped optimizations is re-proposed.

## Findings

| ID | Title | Severity | Confidence | Effort | Primary evidence |
|---|---|---|---|---|---|
| A1 | Home cards can link to projects with no page | Medium | Confirmed | S | `src/pages/_views/Home.astro:75–87`; `src/lib/content.ts:148–160` |
| A2 | A stalled contact request keeps the chat busy | Medium | Confirmed | S | `src/components/sections/contact/chat-client.ts:178–185,302–329` |
| A3 | A profile label rename can remove a mobile link | Medium | Confirmed | S | `src/components/sections/Nav.astro:32–35,68–71` |
| A4 | The boundary check skips Astro client scripts | Medium | Confirmed | M | `scripts/check-boundaries.mjs:174–188,238–269` |
| A5 | External links can lose their outward indicator and still pass | Low | Confirmed | S | `scripts/check-links.mjs:30–34,49–58,66` |
| A6 | Six unused dictionary keys still require translations | Low | Confirmed | S | `src/lib/i18n.ts:118,188–192,362,555–559` |

Confidence refers to the code path or check gap. A1–A3 describe trigger conditions, not a claim that current content contains a broken link or that a production submission has stalled.

### A1 — Home and the router disagree on which entries have a page

**Evidence and mechanism.** `src/lib/content.ts:148–160` distinguishes entries with routes (case studies and projects with `page`) from experiments and card-only projects. At build time, `src/pages/_views/Home.astro:49–55,75–87` instead selects featured entries, takes up to three Home-featured ones, and constructs an `entryPath()` for each. Building a path string does not register a route. `src/components/sections/Work.astro:32,55–78` passes those destinations to the cards. `src/content.config.ts:17–28,141–151` does not make Home-featured status conditional on having a route.

**Failure scenario.** An editor promotes a card-only project into the first three Home cards. The entry is valid, the visitor sees a link, and its destination does not exist. The internal-link checks at `scripts/check-links.mjs:54–57` do not resolve the destination.

**Fix direction.** Apply the content seam’s route-eligibility rule **before** taking the three linked cards, without changing listing counts or excluding card-only entries from the Work listing.

**Verify.** In a fixture, rank a featured card-only project ahead of three eligible projects. Build Home: all three eligible cards should appear, all their hrefs should resolve to emitted pages, and the card-only entry should remain on Work. Exercise an experiment the same way.

### A2 — The contact chat has a busy state with no deadline

**Evidence and mechanism.** The chat sets `busy` while it awaits `send()` (`src/components/sections/contact/chat-client.ts:178–185`). Both the fetch and JSON body read can wait without an application deadline (`:302–329`). While busy, submission and action handlers return early (`:54–67`); retry and copy are offered in the failure flow (`:287–298`).

**Failure scenario.** The endpoint accepts a connection but never finishes the response body. The visitor cannot tell whether the message arrived or use the chat’s recovery actions. This is a missing transition, not a reason to rewrite the chat engine.

**Fix direction.** Apply an abort deadline across **both** the request and body read, then enter the existing failure flow with the visitor’s answers intact. Do not retry automatically: the endpoint may already have received the submission.

**Verify.** Stall the request before headers, then separately send headers and stall the body. Advance past the deadline in each case. Assert that busy clears, the original answers can be copied, and no second request is made until the visitor chooses retry.

### A3 — The mobile menu uses editable copy as a profile identifier

**Evidence and mechanism.** Profiles already have separate `id`, `label`, and `icon` fields (`src/content/links.json:3–15`; `src/content.config.ts:166–174`). The layout passes `{label, href}` rather than the icon (`src/layouts/Base.astro:20–21,117`). Nav indexes an icon map by label using a type assertion, then conditionally renders the **whole anchor** if the lookup succeeds (`src/components/sections/Nav.astro:32–35,68–71`). The Links view already uses the content icon (`src/pages/_views/Links.astro:98–99`).

**Failure scenario.** Rename “GitHub” to “GitHub profile” without changing its ID, URL or icon. This valid copy edit removes the mobile menu link rather than just changing its accessible name.

**Fix direction.** Pass the typed content icon alongside the label and href; do not reconstruct identity from display text.

**Verify.** Render a profile with that renamed label. Assert the mobile anchor retains its URL and icon and exposes the new accessible label; compare with the same profile on Links.

### A4 — Astro client imports are invisible to the architecture gate

**Evidence and mechanism.** `scripts/check-boundaries.mjs:174–188` extracts frontmatter from `.astro` files and skips files without it. The import rules at `:238–269` inspect that extracted text. Client `<script>` imports are an actual project pattern (`src/components/sections/Lens.astro:40–42`; `src/pages/_views/Post.astro:145–146`).

**Failure scenario.** A `ui/` component imports a browser-compatible `src/lib/` helper from its `<script>`. The app can still compile, and the checker never reads the import. Copying the supposedly portable component to another project then fails. This is a checker blind spot, not an observed forbidden client import.

**Fix direction.** Inspect executable Astro script bodies as well as frontmatter, including files without frontmatter. Preserve source line offsets and the checker’s zero-dependency constraint; leave inert data scripts alone.

**Verify.** In isolated checker fixtures, put a forbidden UI-to-lib import in frontmatter, in a client script, and in a script-only component. All three should fail at the import line. A UI-local script import should pass.

### A5 — The external-link check accepts links that violate the documented policy

**Evidence and mechanism.** `scripts/check-links.mjs:49–58` checks an external anchor’s target and new-tab note and rejects a right arrow. It does not require the outward icon or check the `rel` tokens. The classifier at `:30–34` also treats a protocol-relative external URL as internal. The success message at `:66` describes a stronger guarantee. This script is the final step of `check` (`package.json:11`).

**Failure scenario.** A raw external text anchor keeps `_blank` and its hidden note but loses its outward icon and `rel`. The gate stays green although the visitor no longer has the visible cue that the link leaves the site. The shared link components generate the right output; raw markup need not.

**Fix direction.** Check both required `rel` tokens and the outward indicator, retaining the documented exception for logo-only links with accessible labels. Resolve `//host/path` against the site URL before classifying it.

**Verify.** Run the checker against small built-HTML fixtures: remove the icon alone and `rel` alone (both fail), supply a compliant logo-only link (passes), and use `//other.example/path` (external rules apply). Include output from the existing link helpers as passing controls.

### A6 — Definition-only dictionary keys make the wrong copy look editable

**Evidence and mechanism.** `nav.menuLinks` and `caseStudy.{problemHeading,featuresHeading,decisionsHeading,mistakesHeading,growthHeading}` are required in `src/lib/i18n.ts:118,188–192` and populated in English (`:362,555–559`), Spanish (`src/lib/dictionaries/es.ts:6,29`) and Portuguese (`src/lib/dictionaries/pt.ts:6,22`). Exact-name searches across `src/` including MDX/JSON content, `scripts/`, `astro.config.mjs`, and `package.json` found only declarations and dictionary values. The consumers do not dynamically look up these names; the case-study component renders headings from entry data (`src/components/sections/CaseStudy.astro:23–32`).

**Failure scenario.** A maintainer edits the apparent translation of a case-study heading in all three languages; the visible heading does not change. The cost is misleading maintenance work, not demonstrated visitor bytes.

**Fix direction.** Remove just those six members from the interface and all three dictionaries. Leave heading content and the location of the English dictionary unchanged.

**Verify.** Typecheck all locales and compare the rendered navigation and case-study headings before and after; neither should change.

## Checked and fine

- EN/ES/PT route wrappers delegate to shared views; project wrappers use `projectRoutes(locale)`. Notes links use the entry’s language for untranslated fallback posts. No duplicate page body identified.
- Runtime content access remains in `src/lib/content.ts`; the observed component imports from `astro:content` are type-only. No repository abstraction is warranted.
- `Button.astro:12–31` and `TextLink.astro:13–34` supply the external target, rel and note. A5 concerns enforcement outside these helpers.
- `CaseStudy.astro` is long mainly because of its styles; its template is short and data-driven. The chat engine is already separate from the DOM and transport. Neither warrants a split based on line count alone.
- The declared dependencies have identifiable consumers. Inspected source images and fonts had references; no asset deletion is recommended. CSS selector and custom-property liveness was not exhaustively established.
- The GitHub build fetch already caches its promise, sets a timeout and handles failure (`src/lib/github.ts:19–21,29–68`). No build timing or rendering-performance claim is made here.
