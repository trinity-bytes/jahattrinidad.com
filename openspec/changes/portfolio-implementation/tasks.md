# Tasks: portfolio-implementation

> Authority: `proposal.md` (scope, decisions I1–I6), `design.md` (structure, lens, chat), `specs/` (requirements). Values and boards: `openspec/changes/portfolio-visual-design/design.md`. Final copy: `docs/draft-copy.md`.
> Check for every task: `npm run check` green. Page tasks also get a side-by-side check against their Figma board at 390, 768 and 1440. Chat tasks also run `node --test`.
> Work on a feature branch off `develop`, one commit per task or per ~400 changed lines, Conventional Commits.
> Last updated: 2026-11-18 (phases 0–4 done; spike 4.1 kept the full-page clone: 16.7 ms frames at 390 with 4× CPU throttle).

## Phase 0 — Close the loose ends

- [x] 0.1 Fix `CLAUDE.md`: code fences are highlighted by Shiki with the brand theme; `color-scheme` is driven by `data-lens`, not the OS (project-scaffold delta)
- [x] 0.2 Fix `design.md` §8 of visual-design: the Shiki note is outdated (resolved by "Code theme")
- [x] 0.3 Confirm `node --test` runs `.ts` files on the Node version in `engines` (`>=22.12.0`); if not, raise the floor to the first version that strips types without a flag. Result: 22.12.0 fails with `ERR_UNKNOWN_FILE_EXTENSION`, 22.18.0 passes; floor raised to `>=22.18.0`

## Phase 1 — Foundations

- [x] 1.1 Tokens: replace the placeholder primitives with the brand palette and warm neutrals; semantic aliases with `light-dark()`; `:root { color-scheme: light }` and `:root[data-lens="inside"] { color-scheme: dark }`; remove the `[data-theme]` hook; spacing and type scale from the boards
- [x] 1.2 Fonts: commit Epilogue, Hanken Grotesk and IBM Plex Mono `.woff2` (only the weights the boards use) under `src/assets/fonts/`, register them with `fontProviders.local()`, wire the CSS variables into the tokens
- [x] 1.3 Routes: `ROUTE_BASE` → `work` / `notes`; rename `src/pages/projects/` → `work/` and `blog/` → `notes/`; expose the path builder from `src/lib/content.ts`; replace every hardcoded `/projects/`, `/blog/` (pages, RSS, SEO)
- [x] 1.4 Shiki theme: write the JSON theme from the approved roles table, pass it to `markdown.shikiConfig.theme`; verify contrast of every role in the built output
- [x] 1.5 Schemas: projects `tier`, `team`, `myPart`, `role`/`timeframe` back to optional; posts `type`; new `experience` collection and `listExperience(lang)`
- [x] 1.6 Icons: one `ui/Icon.astro` with the Lucide paths the boards use (`search`, `menu`, `x`, `arrow-up-right`, `message-circle`, `copy`, `send`), ISC notice kept
- [x] 1.7 Hero assets: export the web-sized sky, near hill and portrait from Figma into `src/assets/hero/` (visual-design `assets.md`), check sizes and alpha
- [x] 1.8 Dictionary skeleton: the section groups for Home (Outside and Inside), Work, case study, Notes, Contact, chat, nav and footer, typed so a missing Inside string is a compile error

## Phase 2 — Shell

- [x] 2.1 `Base.astro`: fonts, tokens, `data-lens="outside"` on `<html>`, skip link, `aria-live` region
- [x] 2.2 Nav: Top and Scrolled states (IntersectionObserver on the hero), sticky glass bar with the opaque fallbacks, `aria-current` on the active section; language switch hidden until a second locale exists (D10)
- [x] 2.3 Footer: ground, the soft fade over the hill (D17), ghost name `aria-hidden`, the I-shortcut toggle
- [x] 2.4 Backgrounds: bytes generated as SVG at build, light gradients, grain; masks off text (40 → 120 px); hidden under reduced transparency and forced colors

## Phase 3 — Home, Outside

- [x] 3.1 Hero: four layers in paint order, live display name, intro and CTAs; responsive compositions from the tablet and mobile boards
- [x] 3.2 Values: the scannable table with the Garden proof column
- [x] 3.3 Work: Viora wide, Mink'a and Tranqui paired, "See all projects" with the count from content
- [x] 3.4 Experience: sticky left column, list from `listExperience('en')`
- [x] 3.5 Notes: featured latest post and rows from `listPosts`
- [x] 3.6 Contact: facts, the composer (static for now), chips, "Copy my email" and LinkedIn

## Phase 4 — Inside and the lens

- [x] 4.1 Spike: preview layer as an `aria-hidden` Inside clone clipped by `circle()`; measure on a mid-range phone; pick the full-page clone or the per-section fallback (design.md §2)
- [x] 4.2 Inside copy for every Home section (`data-show` pairs), annotations as `ui/Annotation`, note opacity 60%
- [x] 4.3 Lens control: drag, click, Enter, I (ignored in text inputs), Esc, "Back outside", announcement, touch hint
- [x] 4.4 Inside on tablet and mobile: numbered pins plus the stacked list (visual-design 4.3)

## Phase 5 — Other pages

- [x] 5.1 Work index: Featured, More projects, Small experiments, driven by `featured` and `tier`
- [x] 5.2 Case study template (D21: one version, no lens) and the Inspiration Garden entry as its first content
- [x] 5.3 Notes index: hero, featured post, rows with type chip
- [x] 5.4 Post template: reading column, headings, code block chrome with file name and Copy, pull quote, note, figure

## Phase 6 — Designs still owed in Figma (visual-design tasks)

- [x] 6.1 Mobile menu open state (visual-design 4.5), then implement it
- [x] 6.2 `/links/` page (visual-design 7.10), then implement it
- [x] 6.3 Chat conversation view, questions and email template (visual-design 7.11)

## Phase 7 — Contact chat

- [x] 7.1 Engine: `chat-engine.ts` with `next` and `detect`, tests under `node --test` for every scenario in the contact-chat spec; add the tests to `npm run check`
- [x] 7.2 Script: the questions, chips, placeholders and replies from 6.3 into the `Dictionary`
- [x] 7.3 UI: composer → conversation view, typing indicator, chips, editable summary, sent and failed states, live region, focus management
- [x] 7.4 Form service: Web3Forms (open question 2, resolved), wire the POST, honeypot, privacy note, retry and "Copy my email" fallback; send a real test message end to end Real end-to-end send confirmed by the owner from a browser on 2026-11-18 (headless sends are blocked by Cloudflare in front of Web3Forms).

## Phase 8 — Content

- [x] 8.1 Projects: Viora, Mink'a, Tranqui, Inspiration Garden and the Work index "More projects" and "Small experiments", with covers, `tier`, `team`, `myPart` and the approved copy. Done 2026-11-18: covers exported from Work index v2 `2239:17`; facts checked against each repo. Owner-approved corrections to the board copy: Grayscale Studio "Team of 3", AllinBand "Team of 4", ASM8 credits Marco Schweighauser's original instead of calling it abandoned, Mink'a Inside stack drops Room (only planned), Trama moved to Small experiments as a discrete mathematics course demo. Tranqui's repo is `trinity-bytes/tranqui` (not `safe-map`). Bionutricel has no Code link (private repo). Only `case-study` projects get a page; the other tiers link straight to Live and Code. Home now limits featured projects after dropping the Garden, so it always shows three
- [x] 8.2 Experience entries (already real since phase 3; 2026-11-18 adds only the coverage fixture entry)
- [x] 8.3 Posts: the boundary-checker post with `type`; remove `hello-world`. 2026-11-18: title fixed to "…with a zero-dependency script" (visual-design 3.30), the dev.to `canonicalUrl` removed (it returned 404), dates set to the day the script landed (2026-09-18)
- [x] 8.4 Links: the real `links.json` (already real, checked 2026-11-18)
- [x] 8.5 Remove the scaffold samples and add the coverage fixture (content-model delta). Fixture entries have ids starting with `coverage-fixture` (projects, posts, experience); `src/lib/content.ts` drops them from every list and route, in dev too

## Phase 9 — Motion

- [x] 9.1 Hero parallax per layer, tuned in the browser: sky slowest, near hill fastest (owner confirmed 2026-11-18; the Inside annotations "moves slowest" / "moves fastest" describe it). Done 2026-11-20 (`4cec7ee`, `80c03c4`): sky 35 %, name 18 %, hill and portrait with the page; Inside annotations follow. Plus the hero load "sun reveal" (`bbeda8e`, `76fe180`, `60b44d2`). Values in design.md §7
- [x] 9.2 Lens switch transition and nav state transitions. Done: nav glass from first scroll, Home logo after the name, smooth state transitions (`e2561ff`); circular lens reveal from the gesture's origin and the idle shake (`a1893d8`, `821d4aa`, `6d6669b`). Section glow transitions hero → What you get and Notes → Contact (`74333fb` … `7bddefb`). Values in design.md §7
- [x] 9.3 Reduced-motion pass over everything in this phase. Every piece is gated in code (`gsap.matchMedia`, CSS media queries, an early check in the hero's inline script). Browser walk-through 2026-11-28 in Chromium on the production build (`astro preview`) at 1440 × 900 and 390 × 844 (touch) with `prefers-reduced-motion: reduce`, pages `/`, `/work/`, `/work/tourbench/`, `/notes/`, a post, `/links/`, `/about/`, `/es/`, `/pt/about/`: load, scroll, lens switch with `I`, CTA hover, mobile menu and a cross-document navigation, logging every CSS transition and animation, Web Animations call and inline transform/opacity/clip-path change. A control run without reduced motion logged thousands of events per page and a view transition on navigation, so the probe sees motion. Under reduced motion: no Lenis, no parallax, no hero intro, no lens circle, no magnetic CTA, no view transition; only opacity fades of 80–200 ms remain (nav glass, brand, nav pill, menu sheet). One fix: the menu icon still rotated and scaled (`menu-icon-in`) because the reduced-motion override in `Nav.astro` had lower specificity than the rule it meant to cancel
- [x] 9.4 Owner approves the motion on the running site (closes visual-design 6.1, 6.2, 6.4). Approved piece by piece 2026-11-19/20 ("va. queda", "me encanta", "genial", "ya está funcionando con normalidad"); shipped in v1.2.0 (`479e169`)
- [x] 9.5 Motion polish, approved live 2026-11-20 and shipped in v1.3.0 (`85b8994` … `a48f6e8`): lens circle grows from the lens and is centred on touch; the hero name tilts toward the pointer (2.5D); rise and descend glows reworked (round arcs, sunset rim, descend as an overlay from Notes over Contact, start clamped for tall phones); Lenis smooth scroll; magnetic CTAs; nav pill, reliable section spy and a gapless brand hand-off; Contact copy readable over the hills (all ≥ 4.5:1 at 1440, 820, 390). Values in design.md §7. Open: the descend rim is soft over Contact's orange sky; "Or" on phones measures 4.7:1, a thin margin
- [x] 9.6 Landing motion and footer rework, approved live 2026-11-21 and shipped in v1.5.0 (`ed89406` … `33e5fe6`): Contact sky parallax; footer hill climbs and the big name spans the content width, filled with a new blue-hour landscape (owner: "estamos reusando demasiado la imagen del atardecer, necesitamos mas variedad"); content enters line by line after the hero and Notes sinks before the Contact glow, as in the reference video (owner: "el efecto funciona mejor cuando antes de la transicion desaparece el contenido de arriba"); hero intro spacing 16 / 20 / 36 px (28 on phones) sets the CTA apart; the lens shake returns on every page load (owner: "podriamos hacer que siempre se active al entrar o recargar la pagina?"). Verified in Chromium at 1440 × 900 and 390 × 844, Outside and Inside, by sampling the scrubbed values (gradual scroll, jumps, scroll back). Values in design.md §7. Open: the blue-hour image is 1536 px wide, soft at 2x on desktop (upscale if it shows); Notes is shorter than the viewport, so its exit starts while it is almost fully in view
- [x] 9.7 Page covers, hero depth and nav motion, shipped 2026-11-21 in v1.7.0 and v1.8.0: own covers for Work, case studies, Notes and posts with a scroll parallax (visual-design 8.6); nav and footer move between pages outside the Home; the hero's bottom edge no longer shows on the first pixels of scroll (ground bleed, taller portrait); the near hill lags 8% behind the portrait; glow transitions on desktop only; lens hint "Drag to see my technical side"; the Home intro brings the nav in item by item; pages open in a circle from the clicked link; the mobile menu opens out of the menu button. Values in design.md §7
- [x] 9.8 Fixes from the owner's phone tests, shipped 2026-11-22 in v1.9.0: page transitions now play in production (the `@view-transition` opt-in is inline, it was lost on a real network) and going back plays them in reverse; the portrait no longer shows cut at the first viewport's height; the hero CTA scrolls to the Work section like the nav; the hero intro starts from a visible sun with no blank frame or whole-hero flash (`power3.inOut`, 500ms image wait; revert `5e9165e` to restore the previous intro). Verified in Chromium with emulated 150ms latency and a mobile context; on the owner's phone the portrait cut is gone, the load glitch is still intermittent in `astro dev` and is to be judged in production. Open: if it persists in production, run the hero scroll parallax on desktop only

## Phase 10 — Launch

- [ ] 10.1 Configure the Cloudflare deploy for the static build (open question 1, resolved: Cloudflare)
  - 2026-11-19: repo side done: `wrangler.jsonc` (Workers Static Assets, the type Cloudflare recommends over Pages for new projects; `dist/` only, no Worker script) and `.node-version` 24.18.0 (preinstalled in the Workers Builds image, satisfies `engines >=22.18`). Pending, owner in the dashboard: connect the repo with build `npm run check` and deploy `npx wrangler deploy`, add `jahattrinidad.com` as a Custom Domain, redirect `www` to the apex
  - 2026-11-19: live at https://jahattrinidad.com. Worker `jahattrinidad-com` created by a manual `wrangler deploy` (the Git connect form refuses a Worker that does not exist yet); the apex had two stale proxied A records (`54.149.79.189`, `34.216.117.25`, answering 522) that blocked the Custom Domain and were deleted. First release merged to `main` (`94c541c`). Still open: `www` redirect (no DNS record yet), "Always Use HTTPS" (plain http answers 200), a 404 page
- [ ] 10.2 Responsive pass at 390, 768 and 1440 against every board
  - 2026-11-28, board-independent half done: all 52 built routes (en, es, pt) at 390 × 844, 768 × 1024 and 1440 × 900 in `/usr/bin/chromium` on the production build, scrolled one viewport at a time, probed for document horizontal overflow, visible text past the viewport edge (outside a clipping ancestor), text clipped by `overflow: hidden` without an ellipsis or line clamp, and controls under 24 × 24 px (WCAG 2.5.8, inline links in prose excluded). Result: 0 findings in 156 runs. The probe was checked against seeded failures (a 600 px block, a clipped line, a 12 px link), all three reported. Still open: the visual comparison with the Proposed boards, which needs a Figma connection (none in that session) and the `tools/` pipeline of `design-audit/proposal.md`, not present in this clone
- [ ] 10.3 Accessibility: Lighthouse 100 on Home, Work, a case study and a post; keyboard and screen reader walk-through of the lens, menu and chat
  - 2026-11-28, Lighthouse 12.8.2 on production (v1.13.0), mobile and desktop: accessibility 100 on Home, `/work/inspiration-garden/` and `/notes/why-a-boundary-checker/`; best practices and SEO 100 on all four. `/work/` scores 97: the host chip in the More projects browser bar (`WorkMore.astro` `.bar`, `color: var(--green-500)` `#44b34f` on `--color-bg` `#faf6e8`, 12 px) measures 2.48:1, under 4.5:1. The colour comes from the approved card (Option B), so a darker green is a design change: propose it in Figma first. Still open: that decision, and the keyboard and screen reader walk-through
- [ ] 10.4 SEO: titles, descriptions, Open Graph images, canonical, sitemap, RSS
  - 2026-11-19: favicon set, `site.webmanifest`, theme-color and the default Open Graph image (`public/og/default.jpg`, from Figma `2374:231`) with width, height and alt in every page head; `buildSeo` emits `og:image`, pinned by `src/lib/seo.test.ts`. Still open: the review of titles, descriptions, sitemap and RSS
  - 2026-11-19, per-page OG (owner: "vamos por la generacion propia"): every note and case study gets `/og/<route>.jpg`, rendered at build time by `src/pages/og/[...route].jpg.ts` through `src/lib/og.ts` from the Figma template `2374:241` (background exported without text to `src/assets/og/page-background.jpg`). New direct dependencies: `satori` 0.63.2 (text layout to SVG) and `sharp` 0.35.4 (already installed by Astro, now declared). satori does not read woff2, so `src/assets/og/` holds TTF copies of Epilogue 600 and IBM Plex Mono 500 with their OFL licenses. Titles clamp at three lines. Rejected: exporting each card by hand from Figma (no dependencies, but one export per new note). Independent verification 2026-11-19: no blockers. Follow-ups: the endpoint renders `en` only, so it must loop over locales when Spanish lands (7.8); glyphs missing from the two fonts render as nothing, without a warning
  - 2026-11-21, Home snippet (owner: "al buscarme en google el primer resultado me presenta como cantante del coro polifonico xd, seberia ser algo mas profesional"): Google rewrote the `/es/` snippet from the choir entry because the Home description was `hero.sub` (no name, no role) and the choir photo alt was the only Home text naming "Jahat". The Home now has its own `meta.homeTitle` and `meta.homeDescription` in en, es and pt, leading with "Jahat Trinidad, Design Engineer in Lima", plus a schema.org `Person` JSON-LD (`personJsonLd()` in `src/lib/seo.ts`, rendered by `Base.astro`'s `jsonLd` prop; name, role, Lima, UPC, profiles from `links.json`; `<` escaped), pinned by `seo.test.ts`. Shipped in v1.6.0. Pending, owner: request reindexing of `/es/` in Search Console; Google may still pick its own snippet
- [ ] 10.5 Performance: image sizes, font subsets, no layout shift from the hero
  - 2026-11-28, Lighthouse on production: performance 93–98 desktop, 84–96 mobile; CLS 0 to 0.011 (no shift from the hero); LCP 0.8 s desktop, 2.4–2.9 s mobile. Home transferred 7 MB and every page 3.6 MB or more because two components served the original PNG instead of `astro:assets` output: the Home project card covers (`ProjectCard` `<img src={coverImage.src}>` unless `optimized`, 2.3 MB + 0.7 MB) and the footer hill (`Footer.astro` `<img src={hill.src}>`, 3.2 MB on every page). Fixed in `1eef782` (covers through `<Image>`, WebP 57–171 KB) and the footer commit after it (`<Picture>` AVIF/WebP, 74 KB at 1440; footer capture identical to production at 1440 and 390, 0.00 % pixels changed). Shipped in v1.13.1; Lighthouse mobile after the deploy: Home 7005 KB → 911 KB, performance 84 → 91; the post 3671 KB → 523 KB, performance 95. Still open: font subsets (7 woff2 files, 24–43 KB each, not reviewed)
- [x] 10.7 Visitor language: block browser machine translation and redirect first visits to the visitor's language (design.md §4 "Visitor language"). Reported 2026-11-20 by the owner: a Spanish-system phone auto-translated the English home. Owner chose the redirect over a banner ("poner un baner es darle mas trabajo a la mente perezosa de la gente") and as early as possible ("asi no veria la pagina cargar 2 veces"). Verified in Chromium with emulated locales: `es-PE` → `/es/`, `pt-BR` → `/pt/`, `en-US` and `fr-FR` stay, EN picked in the nav sticks, `/work/` → `/es/work/`, an English-only post stays. Shipped in v1.4.0. Open: confirm on a real phone after deploy
- [x] 10.8 CV download (owner, 2026-11-24: "ya tengo mi cv actualziado en trinity-cv/ ahora ya poemos ponerlo en la pagina"). Static PDFs per locale at `/cv/jahat-trinidad-cv-{en,es,pt}.pdf` (`public/cv/`, copied from the separate trinity-cv repo), built by `cvPath(lang)` in `src/lib/cv.ts`, pinned by `cv.test.ts`. Linked from the Contact fallback row ("CV (PDF)", beside LinkedIn), a `/links` card, and the chat's hiring "Download my CV" step (the old `CV_URL` placeholder is gone). Opens in the browser, no forced download. Rejected: an HTML `/cv` page (duplicates the Home experience) and the `download` attribute (awkward on phones). Saved file name carries the role (owner: "que al leer el noomobre pueda saber rapidamente quien y a que rol aponta mi cv"): `public/_headers` sets `Content-Disposition: inline; filename="Jahat-Trinidad_Frontend-FullStack_CV_<LANG>.pdf"`, so the URL never changes and repositioning edits three lines. Verified with `wrangler dev`. Shipped in v1.10.0. Open: the PDFs carry the owner's phone and Gmail; Contact shows the Outlook address
- [x] 10.9 Project decisions from evidence (owner, 2026-11-25: the "alternatives" Codex drafted were inexact). The "key decision" rows on the nine `tier: project` pages (en, es, pt) were rewritten from commits, ADRs, logs and code instead of guessed rejected alternatives (65bf67b); Grayscale Studio's rounding and Bionutricel's catalog source corrected (f67eae9). Merged into develop in 5a0977a
- [ ] 10.6 Owner sign-off, then archive this change and visual-design, merging the spec deltas into `openspec/specs/`
