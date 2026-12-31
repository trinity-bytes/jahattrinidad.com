# Oxapampa redesign in code

Objective: ship the approved Oxapampa design on every page, in one release. Branch `feat/oxapampa-redesign` from `develop`; nothing is released before all pages speak the new language. Delivery strategy: `ask-on-risk`.
Runner: `npm run check` (boundaries, tests, types, build, links). Baseline on 2026-12-30: green, 54 pages.
Design records: `openspec/changes/oxapampa-direction/` (`proposal.md`, `tasks.md`, `figma-handoff.md`). Figma file `gq6glEp9QrPOnEyYG9dldh`.

## Specs

- **S1 — One branch, one release.** "podriamos ir trabajando en una rama a aparte antes de sacar release. osea, obviametne iremos pasando el resto de diseños al nuevo lenguaje." This closes task 4.4 of `openspec/changes/oxapampa-direction/tasks.md`: Home and About do not ship first.
- **S2 — Boards.** Home `2658:222` (1440), `2700:310` (768), `2694:331` (390), hero fit `2694:399` (360 × 640). About `2709:15`, `2712:14`, `2712:314`. Code implements approved boards only.
- **S3 — One Home, no lens (O8).** The lens, the `I` shortcut, the Outside / Inside pair and the footer line that mentions it are retired. Pieces open in place with a visible button.
- **S4 — Tokens.** Names and values as in `figma-handoff.md` T1. Light ground is mist `#EFF3EE`. Each project gives its accent: Mink'a `#32C86E`, Viora `#E5BB46`, Tranqui `#5AA5FA`; coral marks Experience, lilac marks What you get, yellow is Send.
- **S5 — Hero wall (O5, O6, O7).** Mink'a, Viora, Tranqui, with the values in "Motion values" of `proposal.md` and the prototype `design/prototypes/hero-v2.1/`. Neutral navbar. Copy: "I design products and build them, / from first sketch to working code." and "Nothing gets lost between design and code: it looks right, it works, and it ships sooner." The main button is fully visible at 360 × 640.
- **S6 — Hero fallbacks.** The page is complete before and without WebGL2: portrait, active project, text and controls come from the HTML. Reduced motion starts paused, with a short fade and no travel. A pause button is always present (WCAG 2.2.2).
- **S7 — Work cards.** "See technical details" / "Hide technical details"; es "Ver detalles técnicos" / "Ocultar detalles técnicos"; pt "Ver detalhes técnicos" / "Ocultar detalhes técnicos". Opened, the card shows stack, what I owned and the key decision.
- **S8 — What you get.** The Garden recording is the background of the whole section on desktop, and a window above its proof at 768 and 390. Pause button; reduced motion shows the still frame.
- **S9 — Notes.** Latest article as the featured card, then one list, newest first, with source, title, date and arrow. External post: "First place at Challenge for Change UPC 2026, with Willay", Dec 20, 2026, "in Spanish", https://www.linkedin.com/posts/trinitybytes_challengeforchange-upc-gestiaejndelriesgo-ugcPost-7540542465129279488-YinF/. Hand-picked content source, read through `src/lib/content.ts`; no embeds or network APIs.
- **S10 — Experience.** Photo of the diploma in the hackathon entry, with alt text in en, es and pt. The "In how I build: …" line of each skill is always visible.
- **S11 — Closing.** Contact over the cloud forest, with its own crop per size, and the compact footer on mist. Nothing covers the skyline of La Bella Durmiente.
- **S12 — About v3**, with the photos and captions recorded in `proposal.md`.
- **S13 — Photos (O4).** Sharp up to about 700 px wide; larger only blurred, darkened, with grain.
- **S14 — Three languages.** Every string goes through the `Dictionary`, in en, es and pt. The es and pt copy of the new texts is a draft until the owner reads it.
- **S15 — Remaining pages.** Work index, project page, case study, Notes index, post and Links are drawn in Figma and approved by the owner before their code.

## Tasks

Route: inline, unless noted. Method (owner, L3): every visual section is written new from its board, never edited from the old one; the commit that connects it deletes the old one. Content, `src/lib/` seams, SEO, i18n, chat logic, tests and checks stay.

- [x] T1 — Tokens in `tokens.css`; `light-dark()` stays and resolves by surface (`data-surface="dark"` sets the dark scheme) (S4)
- [x] T2 — Shared frame: neutral nav over photos, Contact with the cloud forest, compact footer (S11, S14)
- [x] T3 — Hero wall: tested pure math in `src/lib/`, shader and controls, HTML fallback, mobile fit (S5, S6)
- [x] T4 — Work cards that open in place (S7). Commit `fcdd94e`
- [x] T5 — What you get with the recording, re-encoded to 1.5 MB or less and loaded only near the viewport (S8). Commit `f571b58`
- [x] T6 — Experience with the diploma, About card, Notes with the external post (S9, S10, S13)
- [ ] T7 — Remove the lens once nothing on the Home uses it: `Lens`, `lens/`, `lens-keys`, annotations, `data-show`, Inside-only strings, and the `CLAUDE.md` rules that describe them (S3)
- [ ] T8 — About page (S12, S13)
- [ ] T9 — Figma: boards for the remaining pages at 1440, 768 and 390, using the components Codex is building; owner approval (S15). Can start once the design system is ready, in parallel with T3–T8
- [ ] T10 — Code of the remaining pages, removal of the old covers and page hero, and the texts about the lens in `portfolio.mdx` (en, es, pt) (S15)
- [ ] T11 — Release checks: three sizes, three languages, keyboard and screen reader names, contrast, reduced motion, loading weight against the live site, share images; mark D1, D2, D5, D11 and D18 as superseded (S1)
- [ ] F1 — Figma: Brand and Design system pages. Route: delegated to Codex in Herdr pane `w5:p2`, agent `figma-brand`, spec `openspec/changes/oxapampa-direction/figma-handoff.md`

Not blocking: the new hero portrait (task 3.1 of the direction). The current one is replaced when the owner has it.

## Log

- **L1 (2026-12-30), owner:** "vamos a pasar con la implementacion del diseño en codigo. podriamos ir trabajando en una rama a aparte antes de sacar release. osea, obviametne iremos pasando el resto de diseños al nuevo lenguaje. mientras tanto, delega a codex con herdr para que actualice las paginas de brand y design system en el figma"
- **L2 (2026-12-30), owner, on the plan:** "dale"
- 2026-12-30: branch created; records committed in `bfe3deb`, hackathon content in `9b5b0d8`. Baseline check green. F1 launched. No design or component code yet: the direction's records ask for this plan to be shown to the owner first.
- **L3 (2026-12-30), owner:** "aunqne,awanta, si estamos en una rama nueva, por que no simpelemtne se empieza de cero y se extrae solo lo qu ese va a usar de la rama principal, o es mas complejidad?" Agreed ("dale"): from zero for the visual sections only. The lens is removed at the end of the Home instead of file by file at the start, so no code is cleaned that is about to be deleted. T1–T7 renumbered; nothing had been built.
- 2026-12-30, T1: semantic values follow the modes "Oxapampa light" and "Oxapampa dark" that Codex filled in Figma, except `essay-chip`, which stays green 200 with ink text as the approved Notes board draws it (to correct in Figma).
- 2026-12-30, T2: Contact, Footer and PageFooter written new; the nav keeps its behaviour (menu, focus, scroll spy) with a new skin and an `overDark` state. Measured against the boards: Contact 1220 px and footer 209 px at 1440 (exact), no horizontal overflow at 390. Chat opened in Spanish at 1440 and 390. The numbers in the section markers are gone, as in the boards. Tests: visual sections have no meaningful runnable RED; checked by screenshots, types, boundaries and the existing suite.
- 2026-12-30, T3: hero written new in `Hero.astro` + `hero/` (project config, shader, client); motion and color math in `src/lib/wall.ts` with 8 tests (RED: module missing; GREEN 8/8). Checked at 1440, 1920, 1024 x 700, 768, 390 and 360 x 640 in en, es and pt: no horizontal overflow, the main button is whole at 360 x 640. Checked too: no WebGL2 (static screen, controls work), reduced motion (starts paused), drag, tap on a side screen, project buttons with the live region.
- T3, differences from the plan: Tranqui's `description` now holds its approved line in three languages, so the hero has one source for names and lines. On phones the project line reserves two rows, because Viora wraps. The lens is no longer mounted (it hung from the old hero); its code goes in T7. The nav no longer hides the name over the hero.
- For T11: the social image alt text (`meta.ogImageAlt`) and the image still quote the old headline.
- 2026-12-30, F1: Codex finished (Figma versions before 2438908483411159631, after 2438929031063997749). 16 primitives, two modes with 47 of 47 values, component families and six proposed brand assets (`2737:35`, `2737:44`, `2737:50`, `2737:58`, `2737:15`, `2737:18`). Not reviewed by eye yet. Contrast to solve in code: About title over the clouds (2.17 to 2.58, needs 3; T8). Copy to approve: open cards of Mink'a and Tranqui.
- 2026-12-30, session closed by the owner after T3. **Resume at T4** (work cards that open in place). Also pending: review Codex's Figma pages by eye and show the owner the proposed copy and brand assets (F1), and `gentle-ai review assess` over the branch, not run yet. For T7: `lens/OutlinedName.astro` has no users left.
- 2026-12-31, T4: `SelectedWork.astro` + `work/` (card, client) written new; `Work.astro` keeps only what the Work index uses. Selected work now follows the hero, as in the boards. Measured: section 1765 px against 1767 at 1440, closed cards 805 (exact), no horizontal overflow at 1440, 1100, 768 and 390 in en, es and pt. Checked in a browser: open, close, rapid clicks, focus, reduced motion, a script-free copy of the page. Types, 121 tests, build and links green. No meaningful runnable RED (visual section); no pure logic added.
- T4, what the boards do not draw: one card open at a time (the open one takes the row, the other two share the next). All closed: three in a row from 1200 px, below that the first one takes the row. The card that was clicked stays in place on screen; focus goes to the new heading, and back to the button on close. Without JavaScript the closed cards link to their project. Viora's key decision takes the shorter text of the approved board, in three languages. The open cards of Mink'a and Tranqui use the texts the live site already had. Risk: none.
- To correct in T5: "What you get" still has its old skin and its "02 —" marker, now below the new cards.
- 2026-12-31, T5: `WhatYouGet.astro` + `what-you-get/client.ts` written new; `Values.astro` and its two copies of the text (Outside and Inside) are gone, replaced by `home.values`. Recording re-encoded in four files: 1440 AV1 1.37 MB, 1200 H.264 1.28 MB, and for the window at 768 and 390 an 800 px crop, AV1 0.65 MB and H.264 0.79 MB. A visitor downloads one of them, and only when the section is within half a screen; nothing is requested at the top of the page. Out of view it stops. With reduced motion or data saving nothing loads until play is pressed.
- T5, what the boards do not draw: rows open independently; the recording hangs from the top and does not move when a row opens; between 1025 and 1199 px the tablet layout stays, because two columns of rows do not fit. The veil closes from the middle of the recording down at every height, because a taller section (Portuguese at 1200) uncovered a stranger's portrait. `ui/PauseButton` is now shared with the hero.
- Checked in a browser at 1440, 1200, 768 and 390 (en, es, pt), 1920, reduced motion, and a script-free copy; types, 121 tests, build and links green. No meaningful runnable RED (visual section and browser media APIs). Risk: none.
- 2026-12-31, T6: `Experience.astro` rewritten, `AboutCard.astro` and `LatestNotes.astro` new; `AboutBand` gone; `Notes.astro` and `PostRow` keep only what the Notes index and the posts use. External posts live in `src/content/external-posts.json` (new collection), read through `listPublished()`; the merge is pure, in `src/lib/published.ts`. RED: `published.test.ts` failed, module missing; GREEN: 4 tests. 125 tests, types, boundaries, build and links green.
- T6, content: `carriesOver.insideTitle` became `practice` with the board's wording (en) and drafts in es and pt ("Al construir: …", "Ao construir: …"); `toolNote` left with the annotations. "in Spanish" shows only where the page is in another language. The list stops at 4 entries (assumption: the boards show 2). About card: photos beside the text from 1200 px, below it under that width. The owner's photos: `heart-left/right.jpg`, 720 x 900, the crops of the board.
- Checked in a browser: 1440, 1100, 768, 390; en, es, pt; Notes index and a post. No overflow, no errors. Risk: none.
