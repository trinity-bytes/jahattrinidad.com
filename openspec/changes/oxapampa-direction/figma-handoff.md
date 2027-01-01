# Handoff: update the Brand and Design system pages in Figma

> Requested by the owner on 2026-12-30, verbatim: "delega a codex con herdr para que actualice las paginas de brand y design system en el figma".
> File `gq6glEp9QrPOnEyYG9dldh`. Pages: Brand `2005:130`, Design system `2501:136`.
> Site code is written in parallel on `feat/oxapampa-redesign`, using the token names in this document. Do not rename them; if a name cannot work, report it.

## Read first

`proposal.md` and `tasks.md` in this folder, then `CLAUDE.md` at the root. The approved boards are the only source for how things look:

- Home: `2658:222` (1440), `2700:310` (768), `2694:331` (390). Hero states: `2662:292`, `2662:244`, `2662:340`.
- About: `2709:15` (1440), `2712:14` (768), `2712:314` (390).
- Palette: `2628:156`. Hero v2.1 replaced the flower as the source of the hero accent; where the palette board and `proposal.md` differ, `proposal.md` wins.

## Limits

- Write only on the pages Brand and Design system, and in the variable collections. The approved boards are read-only: do not bind, rename or move anything on them.
- Do not edit the repository and do not run git. Another agent is working in this tree.
- Delete nothing. The live site and the pages Home, Work & projects and Notes & links still use the current variables, components and modes.
- Never change the value of an existing variable in the modes Outside or Inside: those pages would be recolored.
- No generated images. Use the owner's photos and the drawn cloud forest already in the approved boards, within rule O4: sharp only when small, blurred when large.
- No invented copy, figures or claims. Use text from the approved boards. Text that does not exist there is marked "Proposed copy".
- Everything written in the file is in English.
- Save a named version of the file before the first write ("Before Oxapampa brand and design system") and another at the end.

## T1 — Variables

New primitives (collection Primitives), with WEB code syntax and explicit scopes:

| Variable | Value | Code syntax |
|---|---|---|
| `neutral/mist` | `#EFF3EE` | `var(--mist)` |
| `neutral/cloud` | `#BEC5C4` | `var(--cloud)` |
| `neutral/hairline-cool` | `#C9D3C9` | `var(--hairline-cool)` |
| `flower/yellow` | `#E5BB46` | `var(--flower-yellow)` |
| `flower/coral` | `#F1524A` | `var(--flower-coral)` |
| `flower/coral-light` | `#F28272` | `var(--flower-coral-light)` |
| `flower/violet` | `#694AC2` | `var(--flower-violet)` |
| `flower/lilac` | `#AC77D6` | `var(--flower-lilac)` |
| `flower/lilac-light` | `#BD90E0` | `var(--flower-lilac-light)` |
| `project/minka` | `#32C86E` | `var(--project-minka)` |
| `project/viora` | alias of `flower/yellow` | `var(--project-viora)` |
| `project/tranqui` | `#5AA5FA` | `var(--project-tranqui)` |
| `veil/minka` | alias of `green/950` | `var(--veil-minka)` |
| `veil/viora` | `#1A1208` | `var(--veil-viora)` |
| `veil/tranqui` | `#081629` | `var(--veil-tranqui)` |
| `veil/garden` | `#120E24` | `var(--veil-garden)` |

Collection Color: add two modes, `Oxapampa light` and `Oxapampa dark`, and fill every variable in both. Light is the page (mist ground, white cards, ink text, green-700 muted text). Dark is a dark surface inside the page (the Contact scene, the forest About card, the hero). Read the values from the approved boards. The code syntax does not change. Variables that only served the lens (hero name fill and stroke, annotations, dusk, `footer-name`) take the value they have today in Outside, or in Inside for the dark mode, and are listed in the report as removable after the release.

If the plan does not allow two more modes, stop T1 there, create nothing in its place, and report it.

## T2 — Design system page

Add one section named "Oxapampa · components" beside the current ones, built from the approved boards with variables, text styles, auto layout and real component properties. Reuse the current components when only the mode changes; create one only when its structure is new.

- Nav over a photo (neutral white, Contact as a white outline) at 1440, 768 and 390.
- Button with the project accent, and outline button on dark. States: default, hover, pressed, focus.
- Section header: marker, headline, optional support line and link.
- Hero controls: pause and play, project segments, counter, project name and line.
- Project card: closed and open, for the three projects, at the three sizes.
- "What you get" row: closed and open. Proof block with its three figures.
- Experience entry, with and without photo; skill row; group label with the coral dot; chip.
- Photo with caption.
- Notes: featured article card and published row, with the sources Essay and LinkedIn.
- Contact over the cloud forest, with its composer; compact footer.

Tap areas are at least 44 px at 768 and 390. Record the measured contrast of each text and accent pair; text needs 4.5:1, large text and controls 3:1. Report the pairs that fail and do not fix them with a new color.

Add "Deprecated after the Oxapampa release" to the description of components that belong only to the previous design. Do not remove or hide them.

## T3 — Brand page

Add one section named "Oxapampa · brand" beside "Brand foundations v1". Leave v1 in place and add "superseded" to its section name.

- Foundations v2, documenting approved decisions: the idea ("The forest stays. The flower changes."), palette with roles, how accents are used (the project gives the accent; coral marks Experience; lilac marks What you get; yellow on Send), type, photo rules (O4, plain captions), the cloud forest scene and what may not cover the skyline of La Bella Durmiente, and measured contrast.
- New versions of the pieces that still show the golden hour: Open Graph default and page template (1200 × 630), GitHub preview (1280 × 640), Figma thumbnail (1920 × 1080), LinkedIn banner and X banner (keep the current sizes and safe areas). These are new designs: label each one "Proposed", put it beside the current one, and leave the current one untouched. The owner approves them.
- The favicon stays `J_`, drawn again on 2026-12-31 in the Oxapampa colors (`public/favicon.svg`). The Figma master `2377:178` still shows the old one.

## Known problem in this file

Overrides on instances cloned from another page do not show in the owner's Figma, even when the screenshots look right. Create instances from the local component, and use component properties, modes and variables instead of loose overrides.

## Finish

Check every new frame with a screenshot at 1440, 768 and 390 where it applies, and fix clipped text, overlaps and broken images. Final message, in this order: node ids created, variables created and any that could not be, contrast pairs that fail, differences found between the approved boards, proposed copy, and what was not done.
