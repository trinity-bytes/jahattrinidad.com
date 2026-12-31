# Tasks: oxapampa-direction

> Resume point (updated 2026-12-30), on the Figma page "Pages · Oxapampa" (called "Proposal · Oxapampa" until 2026-12-31):
>
> 1. **The design of Home and About is approved in the three sizes.** Home: `2658:222` (1440), `2700:310` (768), `2694:331` (390). About: `2709:15` (1440), `2712:14` (768), `2712:314` (390). Superseded boards are on the page "Archive · Oxapampa (superseded)".
> 2. **Start here:** the implementation plan is `odd/tasks/oxapampa-redesign.md`, on the branch `feat/oxapampa-redesign`. The owner decided on 2026-12-30 that everything ships together, once Work, the project pages and Notes also have the new design (4.4).
> 3. Not a blocker: the new hero portrait (3.1). It replaces the current one when the owner has it.
>
> Since 2026-12-31 the whole Figma file is being brought in step with the built site: `odd/tasks/figma-oxapampa-sync.md`.

## Phase 1 — Direction and hero

- [x] 1.1 Diagnose color and image style on the current boards
- [x] 1.2 Collect the owner's Oxapampa photos (59, `design/oxapampa/`)
- [x] 1.3 Palette and borrowed accents (`2628:156`)
- [x] 1.4 Hero v2 desktop, three states; approved 2026-12-28 with the neutral navbar
- [x] 1.5 Motion prototype; approved for desktop 2026-12-29

## Phase 2 — The whole Home in Figma

- [x] 2.1 Complete the desktop Home as one page in the new palette, starting from `2630:207`. What lives in Inside today is revealed in place, like the Viora card (O8). Drawn 2026-12-29 as `2639:292`; approval is 2.7
- [x] 2.2 The lens, the `I` shortcut and the footer line that mentions it are retired. Approved 2026-12-30
- [x] 2.3 "Jahat" behind the mountains lives in the About hero, approved with About on 2026-12-30
- [x] 2.8 Closing: closing 7 (`2679:310`), Contact over the cloud forest of La Bella Durmiente and a compact footer without images or large name. Approved 2026-12-30 and placed in Home v4. Earlier attempts are in `proposal.md`
- [x] 2.9 About v2 (`2686:317`): valley hero, pine macro, new headline. Approved on desktop 2026-12-30
- [x] 2.10 Hero v2.1: background, veil and accent from each project, drawn and in the 2.1 prototype. Mink'a opens the wall. Approved 2026-12-30
- [x] 2.11 Garden recording as the full background of "What you get" (`2658:320`), no card. Approved 2026-12-30
- [x] 2.4 Dropped (2026-12-30): the wall stays at three projects, so TourBench and Inspiration Garden need no accent. They also left the hero backgrounds, replaced by Viora and Tranqui
- [x] 2.5 Hero copy approved 2026-12-30, see "Hero copy" in `proposal.md`
- [x] 2.6 Tablet and mobile boards, approved 2026-12-30: Home `2700:310` and `2694:331`, About `2699:598` and `2699:310`. The main button fits at 360 × 640 (`2694:399`)
- [x] 2.12 Notes with the new article and the LinkedIn post about the hackathon, approved 2026-12-30 and placed in the three Home boards. The previous Notes (`2658:522`, `2700:626`, `2694:742`) are archived
- [x] 2.7 Whole Home approved by the owner, 2026-12-30

## Phase 3 — Photos

- [ ] 3.1 New hero portrait (owner): even, neutral, overcast light; hips up; plain background and plain clothes; highest resolution; vertical and horizontal, with air around
- [ ] 3.3 Optional (owner): original, uncompressed files of the Instagram photos, if they still exist; they would lift the limits of O4
- [ ] 3.2 Optional (owner): singing or playing, with the camera, working, taking something apart, laughing

## Phase 4 — Hand-off (open since 2026-12-30)

- [x] 4.1 Mark the superseded decisions in `portfolio-visual-design/proposal.md` (D1, D2, D5, D11, D18)
- [ ] 4.2 Figma variables for mist and the flowers, with WEB code syntax, then `tokens.css`
- [x] 4.3 Update `CLAUDE.md` where it describes the lens, `color-scheme` and the approved boards
- [x] 4.4 Extend the direction to Work, the project pages and Notes (About is done). Drawn, approved and in code on 2026-12-31
- [x] 4.5 Implementation plan (`odd/tasks/oxapampa-redesign.md`) for the wall: static fallback without WebGL2, loading cost, reduced motion, dictionary strings in en, es and pt
- [ ] 4.6 Code notes from the design: new hero copy in en, es, pt; "Ver/Ocultar detalles técnicos" and "Ver/Ocultar detalhes técnicos"; a content source for the LinkedIn post, read through `src/lib/content.ts`; the diploma photo in `src/content/experience/` with alt text in the three languages; whether TourBench keeps its page
