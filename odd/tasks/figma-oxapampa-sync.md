# Figma in step with the Oxapampa code

Objective: every current page of the Figma file shows the site as it is built on `feat/oxapampa-redesign`, and the previous design is kept apart. File `gq6glEp9QrPOnEyYG9dldh`. Records commit on the same branch; no source code changes.
Check: screenshots of the nodes against the captures of the built site, `figma/built/<page>-<width>.png` in the session scratch folder given in each prompt.

## Specs

- **S1 — Everything at once, with helpers.** "en realidad seria para actualizar todo el figma de una vez. apoyate de un subagente codex con herdr para que te ayude, y usa los subagentes que necesites"
- **S2 — What wins.** Where a board and the code differ, the code is right: the owner approved the boards and the differences are recorded in `odd/tasks/oxapampa-redesign.md` (Log, T3 to T11). Texts come from the code, in English: `src/lib/i18n.ts` and `src/content/`. No invented copy, figures or claims.
- **S3 — One surface per writer.** Each writer changes only the nodes named in its task. Only T2 changes variables, styles and components. Nobody edits the repository or runs git, except the parent.
- **S4 — Nothing is deleted.** What is no longer current moves to an archive page or is marked in its name; a named version of the file is saved before and after. A layer inside a current board that the code no longer has may be removed from that board: the saved version keeps it.
- **S5 — Editable and bound.** Real text, auto layout, components, and fills, text and spacing bound to the existing variables and text styles. Never paste a capture of the built site into the file, not even as a hidden layer.
- **S6 — Known problem.** Overrides on instances cloned from another page do not show in the owner's Figma, even when the screenshots look right. Create instances from the local component, and use component properties, modes and variables instead of loose overrides.
- **S7 — Modes.** A new board or component frame sets the Color collection to "Oxapampa light" (`2730:0`), and its dark surfaces to "Oxapampa dark" (`2730:1`); otherwise it turns cream. Set the Breakpoint mode of its width.
- **S8 — Photos (O4).** The owner's photos are sharp only up to about 700 px wide; larger, only blurred, darkened and with grain. No generated images.
- **S9 — English.** Everything written in the file is in English, in sentence case, without the words "proposed" or "proposal" on what is approved.

## Tasks

- [x] T1 — Order of the file: pages renamed and sorted, approved sections renamed, share cards moved to Brand, discarded pieces archived (S4, S9). Route: parent
- [x] T2 — Design system and Brand pages (S2 to S9). Route: Codex in Herdr, reason: independent unit, asked for by the owner (S1)
- [x] T3 — Boards of Home, the hero states and About. Route: delegated, independent unit
- [x] T4 — Boards of Work and the project pages. Route: delegated, independent unit
- [x] T5 — Boards of Notes, the article, Links and the covers. Route: delegated, independent unit
- [x] T6 — Seam check over the whole file, records and `CLAUDE.md` with the new page names. Route: parent

### T2 in detail

Design system (`2501:136`), section "Oxapampa · components" (`2730:1234`). The section holds each component set on the left and a reading view on the right (`2736:1263`); keep that structure.

1. Correct what exists against the code: the open cards of Mink'a and Tranqui still say "Proposed copy" (their texts are `stackSummary`, `myPart` and `keyDecision` in `src/content/projects/minka.mdx` and `tranqui.mdx`); the project card also needs Inspiration Garden, closed and open, on the violet flower (`work/looks.ts`); the published row needs the version with a photo that the Notes page uses; the nav needs the state over a light page (glass bar, `Nav.astro`) with About in it.
2. Add the components that Work, the project pages, Notes, the article and Links brought, each at 1440, 768 and 390 when it changes with the width:
   page cover (`PageCover.astro`: About, Work, Notes); project cover with its screen (`project/ProjectCover.astro`, `ProjectStage.astro`), with the looks of Mink'a, Viora, Tranqui, the Garden and the plain green one; project facts; decision (`project/Decisions.astro`); feature with its button (`project/Features.astro`); next project (`project/NextProject.astro`), with a look and plain; project row (`work/MoreProjects.astro`); experiment row (`work/Experiments.astro`); article cover (`notes/ArticleCover.astro`), with and without photo; table of contents (`notes/ArticleContents.astro`), list and closed fold; code block (its ground is `neutral/ground`: do not change `color/footer`, which the footer uses as mist); link card of the Links page (`_views/Links.astro`).
3. Interactive ones carry default, hover, pressed and focus. Tap areas of 44 px or more at 768 and 390.
4. Components that only the previous design uses say "Deprecated after the Oxapampa release" in their description.

Brand (`2005:130`), section "Oxapampa · brand" (`2737:14`):

1. Foundations v2 (`2739:14`): replace what is no longer true and add what the design gained: one language for covers (the word crosses a sharp window of about 700 px over the same photo blurred, behind its subject); the look of each project, with the Garden; the lighter accent for small text over a photo (62% accent, 38% white); how a photo melts into the green in an article's share card. In the contrast table, the pairs under "Below threshold" that the code already solves are corrected: the About word is 3.12 at its worst, small accent text over a photo 4.76 or more, texts of the share cards 6.37 or more.
2. GitHub preview (`2737:50`), LinkedIn banner (`2737:15`), X banner (`2737:18`) and Figma thumbnail (`2737:58`): bring them to the language of the approved share cards (section "Share cards", `2779:832`). Approved by the owner on 2026-12-31 (L8). Keep sizes and safe areas.
3. The favicon does not change.

### T3 to T5 in detail

For each board: compare it with the capture of its page and width, list the differences, and correct the board. Then compare again. Differences already known are in the Log of `odd/tasks/oxapampa-redesign.md`. Among them:

- T3: the About cover is the sharp window over the blurred hill (accepted boards `2753:409` and `2759:409`), not the large photo of `2709:15`, `2712:14` and `2712:314`; the open cards of the Home; the Notes list of the Home; the fit test `2694:399`.
- T4: the featured cards of Work follow the order Mink'a, Viora, Tranqui, Garden, and the Garden stands on the violet flower with a "Key decision" line; the texts of the Portfolio row; small accent text over a photo is lighter; the decisions of a project page have no technical line under them. The texts of the Viora page come from its content entry.
- T5: dates in sentence case; photos in the rows; the author card is gone; the article shows its whole structure (contents list, headings, sources, "Keep reading", Contact), with its text complete; Links with its networks as words; the covers of 1440 and 390 in the section "Covers" match the ones on their boards.

When a board is correct, its name is `<Page> · <width> · approved 2026-12-31`, or keeps 2026-12-30 for Home and About. Its section already has its final name (T1).

## Log

- **L1 (2026-12-31), owner:** "en realidad seria para actualizar todo el figma de una vez. apoyate de un subagente codex con herdr para que te ayude, y usa los subagentes que necesites"
- 2026-12-31: state found. Variables match `tokens.css` (exception: `color/footer`, mist in Figma for the footer and ground in the code, which uses it only behind code blocks). The Oxapampa components cover only Home and About. The brand section holds share cards that the approved ones replace. Boards were never brought back in line with the code after T4 to T11.
- 2026-12-31, T1 done: pages renamed and sorted, share cards `2779:832` on Brand, archive section `2785:832` with five discarded pieces. File version before the first write: `2439166602355378138`. T2 launched with Codex (Herdr agent `figma-sync`); T3, T4 and T5 with one subagent each.
- 2026-12-31, T3, T4 and T5 done: 28 boards corrected by three subagents, then compared side by side with the captures of the built site at 1440, 768 and 390. Texts and structure match; heights differ by 23 px or less, and some paragraphs wrap a word earlier or later. The work cards on the Work boards were detached (their overrides did not show, S6).
- 2026-12-31, parent pass over all boards: Color and Breakpoint modes, text styles and color variables linked where the value was exact. Two mistakes of that pass, found by comparing with earlier screenshots and corrected: a paint bound to a variable loses its opacity (hairlines, active nav pill, menu ring), and the width's mode shrank 20 titles. The site gives those titles their own sizes (48, 34, 26 and 22 px at 768 and 390, larger than the tokens of that width), so they carry the mode that gives that size. Links take the underline of `TextLink.astro`, arrows the geometry of `Icon.astro`.
- 2026-12-31, T2: first delivery of Codex reviewed by screenshot, 14 corrections sent back (project photo behind the covers, too many variants, repeated text styles, order of the reading view).
- 2026-12-31, T2 done: the second round of Codex was checked by screenshot against its 14 corrections. The parent then corrected what was left: the current page in the nav of the About, Notes and article covers; the plain "Next project", which is light in the code; the play icon, now a vector; the line breaks of the Contact title at 390; the underline of links; focus rings cut by their frames; the portrait of the LinkedIn banner, whose head touched the edge. One mistake of that pass, corrected: it underlined the "LinkedIn" tags of the published rows, which are not links.
- 2026-12-31, T6 done: 34 component sets and 2 single components on "Design system", no overlapping sections on "Pages · Oxapampa" or "Brand", and no instance without its component on the boards. "Proposed" marks only the four assets that wait for the owner: LinkedIn banner `2737:15`, X banner `2737:18`, GitHub preview `2737:50` and Figma thumbnail `2737:58`. Closing file version: `2439177718259738907`. `CLAUDE.md` got the new page names in `73d19df`.
- Not checked: how the file looks in the owner's own Figma (S6); every check here is by script or by screenshot from the API.
- **L2 (2026-12-31), owner:** "falta el menu hamburguesa desplegado de la vista movil. y aca le agregaria mas fotos s mis proyectos, principalmente prioizando lo que construi yo, osea tranqui y inspiration garden." The second part is about the four proposed brand assets.
- 2026-12-31, open menu added: component "Oxapampa / Mobile menu" (`2812:5848`, 768 and 390), the close state of the menu button, and the boards `2812:5980` (768) and `2812:6152` (390) under Home. Positions compared with the build: 390 matches, 768 is 1 px shorter. `MenuRow`, `IconButton` and `LanguageSegment` are in use again, so they no longer say "Deprecated". The ring of the menu button is 35%, as in the code; the ink variants of three control sets were invisible on their dark ground and now sit on mist.
- 2026-12-31, brand assets `2737:15`, `2737:18`, `2737:50`, `2737:58`: Tranqui and Inspiration Garden in front, Mink'a behind on the right. Each screen is its own layer. The headline takes four lines in all of them, a little smaller. The Garden uses a crop without the raw `&amp;`. They still wait for the owner's approval.
- **L3 (2026-12-31), owner:** "Creo que no era necesario poner uno encima del otro para que los proyectos de Tranky y Special Garden se vean. En realidad, la idea no era que se vean, sino que tranquilamente podrían haber seguido el recorrido o la línea de Minka y simplemente haber sido ajustados como fondo, como parte del fondo, con un degradado que creo que hubiese quedado mejor, ¿sabes? Porque, o sea, tampoco la idea es que se vea qué proyectos hay, porque por tamaño no se va a leer, entonces por las puras o en vano pretender eso, sino que simplemente utilizarlos como parte del fondo, o sea, prácticamente de forma decorativa. los menus despleados estan aprobados"
- 2026-12-31: the open menus are **approved**. The four brand assets were redone: Inspiration Garden, Tranqui and Mink'a form one line in perspective behind the portrait, faded to the left and to the bottom with gradient masks, at 72% opacity (layer "Project screens · background" in each asset). The stacked version is gone. They stay "Proposed" until the owner approves them.
- **L4 (2026-12-31), owner:** "esta bacan pero falta la lijera curvatura y subirle un poco a la opacidad, casi no se notan"
- 2026-12-31: the line of screens in the four brand assets now has the curve of the Home hero (inside of a cylinder, same camera as `src/lib/wall.ts`), centered behind the portrait. Opacity went from 72% to 90% (Mink'a from 62% to 85% inside the group) and the left fade is shorter. Still "Proposed" until the owner approves them.
- **L5 (2026-12-31), owner:** "que la curvatura tome el ancho de toda la imagen de acuerdo al formato"
- 2026-12-31: the curved wall now spans each brand asset edge to edge. Each format has its own cylinder, centered in the image, with its edges at 0.95 rad; panel height in radii: GitHub 0.5, thumbnail 0.56, LinkedIn 0.36, X 0.42. Order: Inspiration Garden, Tranqui, Mink'a; the two banners start with Viora. The Garden sits under the headline, so it is dimmed, slightly blurred, and its whites are lowered. Contrast at the worst point behind the headline, measured on the HTML mock and not on the Figma render: green about 3:1, white 4.4:1 or more. Layers: "Project screens · background" > "Wall of screens" and "Shade under the text". Still "Proposed".
- **L6 (2026-12-31), owner:** "para variar la paleta cambia de lugar viora con inspiraion garden. y oscurece un poco mas el fondo del texto para mejorar el contraste"
- 2026-12-31: in the LinkedIn and X banners Inspiration Garden is on the left, at full tone, and Viora sits under the headline. GitHub and the thumbnail have no Viora, so they keep the Garden there. "Shade under the text" went to 62% in the four. Contrast at the worst point behind the headline (HTML mock): green 3.6:1 on GitHub and the thumbnail, 4:1 on the banners; white 6.3:1 or more. Still "Proposed".
- **L7 (2026-12-31), owner:** "usa la regla de los tercios para ubicar mi foto en el plano. en las imagenes esas"
- 2026-12-31: in the four brand assets the axis of the face is on the right vertical third and the eyes on the upper horizontal third. The portrait grew to a width of 500 (GitHub), 750 (thumbnail), 400 (LinkedIn) and 390 (X). In the image, the face axis is at 51.4% of the width and the eyes at 12.4% of the height. The wall did not change: Tranqui is now behind the portrait and Mink'a is in full view. Swapping those two was tried in a mock and dropped, because the light screen competes with the headline. Still "Proposed".
- **L8 (2026-12-31), owner:** "ahora si. aprobados"
- 2026-12-31: the four brand assets (`2737:15`, `2737:18`, `2737:50`, `2737:58`) are **approved** and no longer carry the "Proposed" mark. Not exported or uploaded to LinkedIn, X or GitHub, and not set as the file thumbnail: that is the owner's step.
- **L9 (2026-12-31), owner:** "si", to moving the share card of Home and pages to the same composition as the brand assets.
- 2026-12-31: drawn as `2822:17` ("Proposed · Share card · Home and pages"), below the current card `2779:833`, which did not change. Same order as GitHub: Inspiration Garden, Tranqui, Mink'a. The headline went from 72 to 62 px to clear the wall. When the owner approves it: export to `public/og/default.jpg`, update `ogImageAlt` in the three languages ("a project screen" becomes several) and the node id in `src/lib/og.ts`, and mark `2779:833` as previous.
- **L10 (2026-12-31), owner:** "si", approving the new share card.
- 2026-12-31: `2822:17` is the current card of Home and pages, in the first place of the section; `2779:833` is kept below it as "Previous". Exported to `public/og/default.jpg`, with new `ogImageAlt` in the three languages. This is the only source change of this list.
