# Code audit fixes (2026-12-04)

Objective: apply the findings of the 2026-12-04 code audit, rendering and animation first.
Branch: develop (owner's git-flow). Delivery: one commit per task. Tests: `npm run check`, plus Playwright numeric checks in Chromium; the owner verifies motion on a phone.

## Specs

- S1 (L1) "busca cuellos de botella. codigo espaguetti. mejoras de patrones y limpieza de basura innecesaria. pon especial atencion a cosas relacionadas al renerizado y animaciones para prevenir mas errores como el que arreglamos hace poco."
- S2 Scroll-linked motion must not write styles from the main thread on each scroll frame where a native scroll timeline can do it (done in 44d19ba).
- S3 The hero load intro must never show an unclipped hero frame because of the safety timeout in Base.astro.
- S4 (dropped) The pointer tilt of the hero name applies only where the pointer parallax runs. Refuted: on touch the name is composited by the parallax animation, not by the zero-angle 3D rotate (CDP LayerTree, see L4).
- S5 Starting a lens drag must not clone and lay out page sections far from the viewport.
- S6 The Values/sections background mask is rebuilt only when the measured text boxes change, never on window resize alone.
- S7 The nav's scroll work (hero-name logo, scroll spy) runs only while it can change something.
- S8 Images: no full-size PNG fallback in `<Picture>`; content covers ship responsive widths.
- S9 Structure and junk: duplicated browser frame, repeated profile portrait, `en` dictionary location, OG background read per card, stale comments.

## Tasks

| ID | Specs | Route | Status | Commit |
| --- | --- | --- | --- | --- |
| T1 | S2 | inline | done | 44d19ba |
| T2 | S3 | inline | done | (this commit) |
| T3 | S5 | inline | pending | |
| T4 | S6, S7 | inline | pending | |
| T5 | S8 | inline | pending | |
| T6 | S9 | inline | pending | |

## Log

- L1 (2026-12-04) User: "audita el codigo del proyecto. busca cuellos de botella. codigo espaguetti. mejoras de patrones y limpieza de basura innecesaria. pon especial atencion a cosas relacionadas al renerizado y animaciones para prevenir mas errores como el que arreglamos hace poco."
- L2 (2026-12-04) User approved the first batch ("dale"); T1 implemented and verified in Chromium (values equal the old formulas at 390 and 1440, incl. after a lens switch).
- L3 (2026-12-04) User: "lo pruebo luego. haz commit, sube a remote y continua con lo siguitne". T1 committed and pushed (44d19ba). Phone test of T1 pending (owner).
- Not deleted on purpose: untracked `open.png` and `docs/arbol.png` (owner's working files); `getProject`/`getPost` (listed in CLAUDE.md as the content API).
- L4 (2026-12-04) T2: RED with the previous build (Hero script delayed 3.1 s): data-hero-intro cleared at 3524 ms, intro done at 6066 ms. GREEN: "playing" at 3162 ms, kept past 3.5 s, cleared after done (6071 ms). S4 refuted with CDP LayerTree on a 390 touch context: h1.name and the outline copy are layers for ActiveTransformAnimation only; no 3D-transform reason. Contact sky, footer hill and name confirmed on the compositor (ActiveTranslateAnimation).
