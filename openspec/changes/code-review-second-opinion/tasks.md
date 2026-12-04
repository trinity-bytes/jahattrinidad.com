# Tasks: code review, second opinion

Read `proposal.md` first (findings, what was checked, decisions D1-D5), then the finding's section in
`reports/render.md` (R*) or `reports/structure.md` (A*). Line numbers are at commit `03fefcf`.

## How to work

- Branch: `develop` (the owner's git-flow; releases go through `release/*` into `main`, which is the
  owner's call). One Conventional Commit per task, with its test.
- Gate: `npm run check` (boundaries, `node --test "src/**/*.test.ts"`, `astro check`, build, link check).
  Logic that can live in `src/lib/` gets a unit test there (`*.test.ts`, `node:test`), written RED first.
  Browser behaviour is checked in Chromium with Playwright against `npm run preview`, at 390×844 and
  1440×900, the way the first audit did (`odd/tasks/code-audit-fixes.md`, Log).
- Follow `CLAUDE.md`: no new dependencies, UI strings only through the Dictionary (en, es, pt), content
  access only through `src/lib/content.ts`, motion and timings stay as approved.
- Do not re-open the items the first audit dropped (S4, S5, S6, cover widths, `en` dictionary move).
- When a task is done, tick it here with the commit hash and the evidence (one line), and move "Resume here".

## Resume here → closed. All eight fixed on 2026-12-04 (`402e822`..`8311c51`), checked by the owner on a phone, shipped in release `v1.15.3`.

## Tasks

- [x] **R1 — Mobile menu scrim after a quick reopen** (`src/components/sections/Nav.astro:150-185`).
  Keep a handle to the scrim's closing animation next to `closing` and cancel both when the menu reopens.
  Accept: at 390×844, open, close, reopen ~100 ms later, wait for the open to finish → `aria-expanded="true"`,
  `menu.hidden === false`, scrim computed opacity `1`, `scrim.getAnimations()` holds no finished
  opacity-0 effect. A normal close still hides the menu and restores background interaction. Reduced
  motion path unchanged.
  Done: `402e822`. RED at 390×844: quick reopen left scrim opacity 0 with `aria-expanded="true"` and a finished 1→0 effect; GREEN: opacity 1, no scrim animations; normal close hides the menu and lifts `inert`.
- [x] **A3 — Profile icons from content, not from labels** (`Nav.astro:32-35, 68-71`; `src/layouts/Base.astro:20-21, 117`).
  Pass each profile's `icon` from `links.json` (as `_views/Links.astro:98-99` does) and drop the
  `profileIcons` label map. The `{ label, href }` objects are built by the views that pass
  `profileLinks` to `Base` (grep `profileLinks`); widen that type to carry the icon. Keep the 18 px size for X and LinkedIn (HO-21).
  Accept: built HTML of the mobile sheet is identical to `03fefcf` on all locales (same hrefs, icons,
  sizes, labels); with a label renamed in a scratch copy of `links.json`, the link stays and shows the new
  label. Restore `links.json`.
  Done: `1e3c2e9`. mobile-sheet `<ul class="profiles">` identical to the previous build on all 54 pages; with GitHub renamed "GitHub (code)" in a scratch `links.json` the link stays with the new label (restored).
- [x] **A1 — Home cards only for projects with a page** (`src/pages/_views/Home.astro:75-87`; `src/lib/content.ts:148`).
  Apply `hasProjectPage` (export it, or add a `content.ts` function such as a `hasPage` flag on the
  listing) before taking the three Home cards. Work listing counts and card-only entries on Work stay as
  they are (read the comment above `homeProjects` and `Work.astro`'s "see all" count).
  Accept: unit test in `src/lib/` for the rule; Home HTML identical to `03fefcf` with today's content;
  with a scratch featured `tier: project` entry without `page` ranked first, Home still shows three cards
  whose hrefs all exist in `dist/`.
  Done: `800356c`. rule moved to `src/lib/project-page.ts` (`hasProjectPage`, `homeWorkProjects`, 3 unit tests RED→GREEN), reached through `content.ts`; Home HTML identical (en, es, pt); a scratch featured card-only entry dated 2030 got no card and every Home `/work/` href exists in `dist/`.
- [x] **A2 — Deadline on the contact submit** (`src/components/sections/contact/chat-client.ts:178-185, 302-329`).
  One `AbortController` deadline covering `fetch` and `response.json()`, then the existing failure flow
  (retry, copy) with the visitor's answers intact. No automatic retry (D4). If the deadline value needs a
  name, keep it beside `SUBMIT_URL`.
  Accept: in Chromium, route the submit URL to (a) never answer and (b) send headers then stall the
  body; after the deadline `busy` clears, the failure actions show, copy returns the answers, and no second
  request is made until the visitor picks retry. Successful submit unchanged.
  Done: `01ee3fb`. 15 s `AbortSignal.timeout` over fetch and body. RED: never-answering submit still busy after 20 s. GREEN for never-answers and headers-then-stalled-body: failed state with retry and copy at the deadline, one request until retry, retry re-sends the answers. Note: the failure flow's copy button copies the owner's email (it always did), not the answers; the answers are kept for retry.
- [x] **A4 — Boundary check reads `<script>` imports** (`scripts/check-boundaries.mjs:174-188, 238-269`).
  Also scan executable `<script>` bodies of `.astro` files (skip `type="application/ld+json"` and other
  data scripts), including files with no frontmatter; report the real line number. Keep the script
  dependency-free (`node:fs`, `node:path` only).
  Accept: fixtures (temporary, outside `src/`, removed after) with a forbidden `ui/` → `src/lib/` import in
  frontmatter, in a client script, and in a script-only component all fail at the right line; a
  `ui/`-local import passes; `npm run check` passes on the real tree.
  Done: `6bbcf9c`. temporary fixtures outside the repo: frontmatter (line 3), client script (line 10) and script-only component (line 4) fail at the right line, JSON-LD and a `ui/`-local import pass; real tree clean.
- [x] **A5 — Link check enforces the ↗ rule fully** (`scripts/check-links.mjs:31-36, 49-58`).
  For external links also require `rel` containing `noopener` and `noreferrer`, and the up-right icon,
  except logo-only buttons whose `aria-label` carries the new-tab note (`CLAUDE.md`, "Link arrows").
  Classify `//host/path` by host like `https://`.
  Accept: small HTML fixtures (no icon; no `rel`; `//other.example/x`) fail; a compliant logo-only link
  and the output of `Button.astro` / `TextLink.astro` pass; `npm run check` passes on the real build. If
  the real build fails, list the offending links for the owner before changing them.
  Done: `f9e5a98`. fixtures: missing icon, missing `rel`, `//other.example/x` fail; a logo-only link and an internal → link pass; the real build's 946 external links pass, so no link needed changing.
- [x] **A6 — Remove unused dictionary keys** (`src/lib/i18n.ts:118, 188-192, 362, 555-559`;
  `src/lib/dictionaries/es.ts`, `pt.ts`). Remove `nav.menuLinks` and
  `caseStudy.{problem,features,decisions,mistakes,growth}Heading` from the interface and all three
  dictionaries in one commit (D5). Re-grep before deleting; the `en` dictionary stays in `i18n.ts`.
  Accept: `npm run check` passes; built HTML of all pages identical to before the change.
  Done: `0da33eb`. re-grepped (no use, no dynamic lookup); all 54 built HTML files byte-identical.
- [x] **R2 — Cancel the hero intro when reduced motion turns on mid-intro** (`src/components/sections/Hero.astro:493-499, 532-590, 618-629`).
  Give each `playIntro()` call an active flag checked after the decode wait and a handle to its timeline;
  the `matchMedia` cleanup invalidates a pending start, kills a running timeline and leaves the hero in
  its static, fully visible state (clear intro-owned inline styles, clear `data-hero-intro`, fire or
  replace `hero-intro-done` so nothing waits on it). Check GSAP `matchMedia` context behaviour first.
  Accept: in Chromium, emulate `prefers-reduced-motion: reduce` (1) during a delayed decode and
  (2) halfway through the circle reveal; in both, the hero is fully visible and no intro style is written
  after cancellation (sample past the original end time). Normal intro and a reduced-motion fresh load
  unchanged. The owner checks it on a phone before release.
  Done: `8311c51`. Chromium, reduced motion emulated during the decode wait and with the circle past 200 px, at 390 and 1440: RED kept writing clip-path and transforms after the change; GREEN: no intro write after the cleanup, `hero-intro-done` fires, marker gone, hero fully visible. Normal intro and a reduced-motion fresh load unchanged. GSAP: tweens created after an `await` are not recorded by the matchMedia context, hence the per-run handle. Owner checked it on a phone (L3).

## Log

- L1 (2026-12-04) Review run by two `gpt-6.2-astra` reviewers in Herdr at `03fefcf`; findings checked
  against source by the orchestrating session (see `proposal.md`). Owner: "deja un infomre completo en
  engram y en especial en openscept y subelo todo a remote. voy a delegar el fx de eso aotra instancia del
  repo sin nuestro engram".
- L2 (2026-12-04) Owner: "en openspec hay un informe sobre fallas encontradas y que estan pendientes de correccion.
  encsrgste de eso". All eight fixed in the D1 order, one commit each, `npm run check` green on every commit
  (113 unit tests). Evidence on each task above. Not pushed.
- L3 (2026-12-04) Pushed to `origin/develop`. Owner tested on a phone over Tailscale (R2 with "Remove animations"
  toggled mid-intro, R1 quick reopen, A3 profile icons): "ya lo probe. todo bien. saca release con git-flow y deja
  documentado en openspec que terminaste de hacer las correcciones. que la reoease sea un fix nomas". Released as
  patch `v1.15.3` (git-flow `release/1.15.3`). This change is complete.
