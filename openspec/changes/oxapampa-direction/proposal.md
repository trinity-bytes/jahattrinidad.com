# Proposal: oxapampa-direction

> Phase: design in Figma plus a standalone motion prototype. **No site code is authorized by this change yet.**
> Session: 2026-12-28 / 29. Last updated: 2026-12-29.
> Figma: file `gq6glEp9QrPOnEyYG9dldh`, page "Proposal · Oxapampa" `2628:14`.
> Engram project `jahattrinidad.com`, topics `brand/spark-direction`, `brand/oxapampa-proposal`, `brand/hero-v2-navbar`, `brand/hero-v2-prototype`.

Moves the brand from the generated golden-hour landscapes to the owner's own photos of Oxapampa, and turns the hero into a wall of finished work. How each idea appeared, and why the others died, is in `process.md`. What is left is in `tasks.md`.

## Read this first

1. **The live site and the approved `Proposed · …` boards still show the previous direction.** They stay in force until the new Home is approved as a whole. Nothing in `src/` changed.
2. **The approval covers the desktop hero and its motion.** Mobile, tablet, the rest of the Home and any code are not approved.
3. Status words: **Accepted** = the owner said so. **Proposed** = built or suggested, not confirmed. **Rejected** = do not bring it back without a new reason.
4. Two things exist only on the owner's machine, because `design/` is git-ignored: the photos (`design/oxapampa/`) and the prototype (`design/prototypes/hero-v2/`). "Motion values" below is enough to rebuild the prototype.

## Why

The owner, verbatim: "no me termina de convencer" (yellow and warm tones); the image style is "elegantoso", "pero por otro lado lo siento aburrido"; what is missing is "una chispa", "sentirlo yo más mío".

| Symptom | Cause found |
|---|---|
| The brand is green, the Home is not | Measured on the Home Outside board: about 46 % muted cream, 18 % vivid yellow or orange, 0.2 % vivid green |
| Warm accents never convinced | The golden-hour photo forces cream and yellow on everything below it (the owner's own diagnosis) |
| Images feel boring | The prompts asked for "calm, empty, minimal, serene": beautiful, but they could be anybody's |
| Inside / Outside feels unfinished | It means designing the same page twice, and few people grab the lens |

## Decisions

### O1 — Oxapampa replaces the golden hour — Accepted (direction)

The owner's place, in the owner's photos: cloud forest, mist, cool light. The mist keeps the page light without making it warm.

- **Would supersede** D1 (golden hour) and D5 (generated hero images) of `portfolio-visual-design` once the new Home is approved.
- **Rejected:** generated minimalist landscapes; a landscape as the subject of the hero (O5).

### O2 — "The forest stays. The flower changes." — Accepted

A fixed base, plus one accent at a time borrowed from a flower in the owner's photos. Owner: "Me convencieron tus colores de acentuación. O sea, si van a ser varios, creo que da mucho pie a juego, a dinamismo."

| Role | Value |
|---|---|
| Mist (light ground) | `#EFF3EE` |
| Cloud | `#BEC5C4` |
| Leaf | `#318D3A` |
| Forest | `#143A17` |
| Ink | `#0A200B` |
| Flower 1, yellow | `#E5BB46` |
| Flower 2, coral | `#F1524A`; on dark `#F28272` |
| Flower 3, violet | `#694AC2` |
| Flower 4, lilac | `#AC77D6`; on dark `#BD90E0` |

- The "on dark" tints are the ones used in the hero; the base tones fail as small text there.
- **Rejected:** red-pink (`#E5264F`) as the single accent. Owner: "ya lo probamos antes [...] simplemente no funciona". Also rejected from the start: the usual tech blue, and purple as *the* brand color. Violet and lilac are fine as one of several borrowed accents.
- Mist and flower values are raw hex on the board. They are not Figma variables or CSS tokens yet.

### O3 — When the flower is vivid, the green goes dark and muted — Proposed

From the owner's method: look at how colors combine in nature and in the photos. In the photos, the green around a red flower is dark and quiet, which is why the flower shines. A light, saturated green such as `#88E88C` fights it.

### O4 — Photos: sharp when small, blurred when large — Accepted

The best files are 1440 px wide and Instagram-compressed. Owner: "incluso en una pantalla de celular se notan los píxeles", and "estoy de acuerdo con eso" about this rule.

- Sharp only up to about 700 px wide on screen, half the file width.
- Large only as atmosphere: blurred, darkened, with a little grain. Macros work best.
- No full-screen landscapes.

### O5 — The hero shows the work, with the owner at the center — Accepted (desktop)

The owner's idea: the portrait in the center, projects passing behind on a curve that bends inwards, and backgrounds that change with them. **The project drives everything:** its blurred macro, its accent, its button.

It must answer in one glance "this person makes digital products, end to end" for three audiences the owner named: programmers, business owners and recruiters.

| Project | Background macro | Accent |
|---|---|---|
| Viora | moss | yellow |
| Mink'a | red flower | coral |
| Tranqui | violet flower | lilac |

- **Rejected: landscape hero** with "Jahat" behind the mountains. Owner: "parece página promocional de Oxapampa y dos parece página de fotógrafo". The name behind the mountains was loved as an image, so it may return in the footer or in About (Proposed).
- **Rejected: initials in binary as a rhythm sequencer.** Owner: "un poco cliché".
- **Rejected for now: showing code in the hero.** Recruiters and business owners would read it as noise.
- **Rejected: flower swatches as a visible control.** At the top the page looks like a photo portfolio; lower down people find it too late.
- **Consequence:** the hero is dark and the page below stays light. The contrast was shown to the owner, who raised no objection.

### O6 — The hero navbar is neutral — Accepted

White text, Contact as a white outline. The fixed green `#88E88C` is out of the hero. Owner: "si, mejor el neutro, me parece".

- **Rejected: a navbar that follows the accent.** Contact would compete with "See my work", and one thing should hold still while the rest changes.
- Applied as overrides on the instances; the Nav component is unchanged.

### O7 — Motion of the wall — Accepted (desktop)

Tested by the owner in the prototype: "me encanta". Values in "Motion values".

### O8 — One Home: pieces open in place instead of an Outside / Inside pair — Proposed

The owner suggested merging both states and dropping the lens as the main way in. The Viora card is the model: "Look inside" lifts the cover like a lid and shows stack, what I owned and the key decision. The owner loved the card, but **has not approved the merged Home**, because it is not drawn yet.

- **Would supersede** D2, D11 and D18, and the lens rules in `CLAUDE.md`.
- Hover alone is not enough: phones need the visible button.
- Cost: the full technical version of each section goes away. That depth moves to the case studies.

## Figma map

| Board | Node | Status |
|---|---|---|
| Hero v2 · Viora / Mink'a / Tranqui, 1440 | `2630:63` `2630:111` `2630:159` | Approved |
| Home v2 · hero + work, 1440 | `2630:207` | Hero approved, rest in progress |
| Nav comparison, neutral vs accent | `2633:156` | Reference; neutral won |
| Work card opened (Viora) | `2628:125` | Liked |
| Palette | `2628:156` | Liked |
| Home with landscape hero and sequencer | `2628:15` | Hero and sequencer rejected; its work card is liked |

## Motion values

Prototype: `design/prototypes/hero-v2/index.html` opens from disk. The source is `src/index.src.html`; `node src/build.mjs` inlines fonts and images.

| Value | Setting |
|---|---|
| Time per project | 5.2 s, with a slow drift of 0.05 panels |
| Turn | critically damped spring, stiffness 34, so a drag or click never jumps |
| Entrance | the wall arrives from 1.5 panels away |
| Panel spacing | 49°; the active panel sits at +33° on desktop and 0° on mobile |
| Curve | inside of a cylinder: radius 1, camera 0.3 behind the center, panel height 0.5, panel arc 0.8 rad, focal length 690 px at 1440 |
| Inactive panels | 55 % opacity |
| Accent and background | mixed by the wall position, the accent in OKLab, so yellow reaches coral through orange |

- One WebGL2 fragment shader draws wall and background; a single number, the wall position, drives everything. CSS 3D would need every panel sliced to look curved.
- Controls: pause, one button per project, drag, click on a side panel. A pause is required because it moves by itself for more than 5 seconds (WCAG 2.2.2).
- Reduced motion: starts paused, no travel, a short fade between projects.
- Measured: 60 fps at 1440 × 900 on an Intel UHD 620.

## Known limits

- **The portrait is a placeholder.** Its golden light suits yellow, less so lilac.
- **The wall loops three projects.** The approved boards also show TourBench and Inspiration Garden behind, but those have no flower or accent yet.
- **The prototype's mobile layout is a draft without a board.** At 360 × 640 the main button is cut off.
- Without WebGL2 the prototype shows only the dark ground. The site needs a static fallback.
- Hero copy ("So nothing gets lost between design and code…") and the Tranqui line are drafts.
