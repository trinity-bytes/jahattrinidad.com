# Code audit fixes (2026-12-04)

Objective: apply the findings of the 2026-12-04 code audit, rendering and animation first.
Branch: develop (owner's git-flow). Delivery: one commit per task. Tests: `npm run check`, plus Playwright numeric checks in Chromium; the owner verifies motion on a phone.

## Specs

- S1 (L1) "busca cuellos de botella. codigo espaguetti. mejoras de patrones y limpieza de basura innecesaria. pon especial atencion a cosas relacionadas al renerizado y animaciones para prevenir mas errores como el que arreglamos hace poco."
- S2 Scroll-linked motion must not write styles from the main thread on each scroll frame where a native scroll timeline can do it (done in 44d19ba).
- S3 The hero load intro must never show an unclipped hero frame because of the safety timeout in Base.astro.
- S4 (dropped) The pointer tilt of the hero name applies only where the pointer parallax runs. Refuted: on touch the name is composited by the parallax animation, not by the zero-angle 3D rotate (CDP LayerTree, see L4).
- S5 (dropped) Starting a lens drag must not clone and lay out page sections far from the viewport. Dropped after measuring, see L5.
- S6 (dropped) The background mask is rebuilt only when the measured text boxes change. Dropped after measuring, see L6.
- S7 The nav's scroll work (hero-name logo, scroll spy) runs only while it can change something.
- S8 Images: no full-size PNG fallback in `<Picture>`. (Responsive cover widths dropped, see L7.)
- S10 The post contents ("In this post") and the lens's idle shake do no layout work per scroll frame or forced reflow.
- S9 Structure and junk: duplicated browser frame, repeated profile portrait, OG background read per card, stale comments, unused declarations. (`en` dictionary move left out, see L8.)

## Tasks

| ID | Specs | Route | Status | Commit |
| --- | --- | --- | --- | --- |
| T1 | S2 | inline | done | 44d19ba |
| T2 | S3 | inline | done | cbc0c8f |
| T3 | S5 | inline | dropped (measured, no clear win) | |
| T4 | S7 | inline | done | 7ac3ca4 |
| T5 | S8 | inline | done | e086fef |
| T6 | S9 | inline | done | ffb5294 |
| T7 | S10 | inline | done | see L11 |

## Log

- L1 (2026-12-04) User: "audita el codigo del proyecto. busca cuellos de botella. codigo espaguetti. mejoras de patrones y limpieza de basura innecesaria. pon especial atencion a cosas relacionadas al renerizado y animaciones para prevenir mas errores como el que arreglamos hace poco."
- L2 (2026-12-04) User approved the first batch ("dale"); T1 implemented and verified in Chromium (values equal the old formulas at 390 and 1440, incl. after a lens switch).
- L3 (2026-12-04) User: "lo pruebo luego. haz commit, sube a remote y continua con lo siguitne". T1 committed and pushed (44d19ba). Phone test of T1 pending (owner).
- Not deleted on purpose: untracked `open.png` and `docs/arbol.png` (owner's working files); `getProject`/`getPost` (listed in CLAUDE.md as the content API).
- L4 (2026-12-04) T2: RED with the previous build (Hero script delayed 3.1 s): data-hero-intro cleared at 3524 ms, intro done at 6066 ms. GREEN: "playing" at 3162 ms, kept past 3.5 s, cleared after done (6071 ms). S4 refuted with CDP LayerTree on a 390 touch context: h1.name and the outline copy are layers for ActiveTransformAnimation only; no 3D-transform reason. Contact sky, footer hill and name confirmed on the compositor (ActiveTranslateAnimation).
- L5 (2026-12-04) T3 measured on a 390 touch context, CPU x4: first drag frame 229-395 ms with the full clone. Keeping far sections as empty boxes gave 229-361 ms (within noise) and broke the preview's fidelity: the copy is laid out Inside, whose heights differ, so boxes sized from the Outside page moved the near sections away from what the switch then shows (up to 2 k px when scrolled). Disabling the copy's animations, images or filters each stayed within noise. Reverted; a device trace is needed before changing the preview.
- L6 (2026-12-04) T4 on a 1440 build, full-page scroll: mask writes 10 at load + 24 during reveals; height-only resizes changed nothing (Chromium drops a write of the same value). Grouping reveals (120 ms) only took it to 22, and dropping the window resize listener would miss text that moves without resizing (vh-based spacing). Backgrounds reverted (S6 dropped). Nav (S7): the hero-name logo now measures only while the name intersects the viewport, and the scroll spy uses an IntersectionObserver on a 0-height band 30% down. Parity: logo state and current link identical at 32 scroll positions (0-7778 px, step 250) against the previous build.
- L7 (2026-12-04) T5: the 8 `<Picture>` (Hero, PageHero, Footer, Links) fell back to full-size PNG (`<img src>` of the home sky was a 9.1 MB PNG). With fallbackFormat="webp": PNGs in dist/_astro 31 -> 2, dist/_astro 8.1 MB; no HTML references a PNG under /_astro. Covers already ship as 1440 px WebP (60-175 KB), so responsive widths were not worth it. The 2 remaining PNGs are the unreferenced originals of forest-hero-2 and coursera-clone covers (emitted by the content schema, never downloaded); left as is.
- L8 (2026-12-04) T6: ui/BrowserFrame.astro replaces the frame duplicated in CaseStudy and ProjectPage (only difference: centred margin in the case study, now the `centered` prop); lib/profile.ts replaces the portrait getImage copied in 7 views; og.ts reads the default background once; stale Nav comment fixed; unused `Icon` import (views/CaseStudy) and `group` binding (Experience) removed (astro check hints 6 -> 4, the rest are in openspec/ tooling). Parity: all 54 pages' HTML identical once scope attributes and asset hashes are ignored, except the shared CSS chunk name (jahat -> profile) and the `centered` class; computed styles and boxes of the frame identical to the previous build on a project page and a case study (en, es) at 390 and 1440. Moving the `en` dictionary out of i18n.ts was left out: CLAUDE.md names that location, so it is the owner's call.
- L9 (2026-12-04) Close: T1-T6 handled (T3 and S6 dropped after measuring). T2-T6 committed locally on develop, not pushed. Pending: owner's phone test of T1 (parallax) and T4 (nav brand), and the push.
- L10 (2026-12-04) User, after "con ello terminaste la correccion de todas las pbservaciones?" and the list of pending items: "si.dale" (post contents and lens shake).
- L11 (2026-12-04) T7: the post contents track headings with an IntersectionObserver (root from the reading line to far below the page, thresholds 0 and 1, so jumps are reported too) and reuse activeHeadingIndex; 0 mismatches against the rule over 119 positions (desktop and mobile, +-1 px around each heading, plus jumps), samples identical to the previous build, click-to-section unchanged. The lens shake restarts a stuck animation over two frames instead of a forced reflow; normal shake at intro + 1.2 s, stuck case replayed at the next interval.
- L12 (2026-12-04) A second, independent review (two `gpt-6.2-astra` reviewers via Herdr, at `03fefcf`) is recorded in `openspec/changes/code-review-second-opinion/` (proposal, tasks, verbatim reports). It re-proposed none of the dropped items; its 8 findings (R1, R2, A1-A6) are tracked there, not here.
