# Proposal: oxapampa-direction

> Phase: design in Figma plus a standalone motion prototype. **No site code is authorized by this change yet.**
> Session: 2026-12-28 / 29. Last updated: 2026-12-29.
> Figma: file `gq6glEp9QrPOnEyYG9dldh`, page "Pages · Oxapampa" `2628:14` (called "Proposal · Oxapampa" until 2026-12-31).
> Engram project `jahattrinidad.com`, topics `brand/spark-direction`, `brand/oxapampa-proposal`, `brand/hero-v2-navbar`, `brand/hero-v2-prototype`.

Moves the brand from the generated golden-hour landscapes to the owner's own photos of Oxapampa, and turns the hero into a wall of finished work. How each idea appeared, and why the others died, is in `process.md`. What is left is in `tasks.md`.

## Read this first

1. **The new Home and About were approved as a whole on 2026-12-30, in three sizes.** The live site still shows the previous direction, and so do Work, the project pages and Notes, whose `Proposed · …` boards stay in force until they are redesigned. Nothing in `src/` changed; the code waits for the implementation plan.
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

- **Supersedes** D1 (golden hour) and D5 (generated hero images) of `portfolio-visual-design`.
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
- **Confirmed 2026-12-31, with no exceptions for one-file photos.** Owner, on the hill at full width, even backlit: "no se ve nitido, osea, se ve de baja calidad. es por la compresion que tiene, por eso teniamos la regla de usar tamaños pequeños para las fotos sin desenfoque". Grading does not rescue a compressed photo; only size or blur does.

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

### O8 — One Home: pieces open in place instead of an Outside / Inside pair — Accepted (2026-12-30)

The owner suggested merging both states and dropping the lens as the main way in. The Viora card is the model: "Look inside" lifts the cover like a lid and shows stack, what I owned and the key decision. The owner loved the card and, after seeing Home v4, approved the merge: "lo de retirar el lente y hacer una home unificada me parece lo mejor".

- **Supersedes** D2, D11 and D18, and the lens rules in `CLAUDE.md`, once the code ships. Until then the live site keeps the lens.
- Hover alone is not enough: phones need the visible button.
- Cost: the full technical version of each section goes away. That depth moves to the case studies.

### O9 — Each article has an image with its own identity — Accepted (2027-01-01)

- **Rule (owner):** the cover of an article is built from what the article talks about (companies, people, facts), and its palette comes from there. It does not have to follow the forest. No green backdrop: the cover always sits on the green of the article header.
- **First one, "Nobody broke RSA-2048 (yet)":** newspaper clippings with the chain of the rumor (signatures, Ring-LWE and factoring struck out in red pencil, RSA-2048 in the beak of the owner's own parrot photo). The parrot is the only element in full color. Names and quotes come from the article, word for word; no faces or logos. Figma section `2882:864`, cover `2882:865`.
- **Share card:** dark under the title, with a long eased fade over the newspaper and the parrot above the fade (`2882:1178`). An article can bring this picture in `shareArtwork`; without it, the card keeps the cover and the usual fade.
- **Rejected:** the parrot over green (low contrast) and over sun yellow (only changed the backdrop), the collage with the site's typeface and one paper color per group (looked like stickers), and a torn yellow paper under the title of the share card.
- **Weight:** the cover is about 100 KB in AVIF at 1280 px, against 23 KB of the previous one. Softening it saved 20% and blurred the small type, so it was not applied.
- Sources, local only: `design/oxapampa/article-covers/nobody-broke-rsa-2048/newspaper/`.

## Figma map

**Since the cleanup of 2026-12-31 the file has three pages:** Brand `2005:130`, Design system `2501:136` and "Pages · Oxapampa" `2628:14`. The owner asked for a file without anything old, so the four "Before Oxapampa" pages, the archive page `2702:510`, brand v1, the retired components, the color modes Outside and Inside, and the Home boards without the first place block (`2658:222`, `2700:310`, `2694:331`) were deleted. They survive in the version history: version `2439342575755034277`, "Before removing the old design · 2026-12-31". In the table below, every node marked archived, superseded, rejected or not chosen is gone; the current Home is `2826:804`, `2826:1335` and `2826:1855`. The next two paragraphs describe the file before the cleanup.

Since 2026-12-31 the file is in this order: Brand `2005:130`, Design system `2501:136`, "Pages · Oxapampa" `2628:14`, a divider, the previous design in four pages "Before Oxapampa · Home / Work & projects / Notes & links / About" (they were called `Proposed · …`), and "Archive · Oxapampa (superseded)" `2702:510`. The approved share cards moved to Brand with the same node ids. What was not chosen on 2026-12-31 is in the archive, section `2785:832`: the About heroes `2750:472` and `2752:409`, the article card `2779:854`, and the two Open Graph drafts `2737:35` and `2737:44`. The update of the boards, components and brand pieces to the built site is tracked in `odd/tasks/figma-oxapampa-sync.md`. The paragraph below describes the file as it was on 2026-12-30.

Since 2026-12-30 the page "Proposal · Oxapampa" (`2628:14`) holds only the current design, in four sections: Home, Home hero, About and Palette. The 18 superseded boards moved to the page "Archive · Oxapampa (superseded)" (`2702:510`) with the same node ids; nothing was deleted. Archived: `2628:15` `2628:125` `2630:63` `2630:111` `2630:159` `2630:207` `2633:156` `2639:292` `2641:534` `2643:594` `2649:222` `2649:271` `2649:382` `2649:439` `2653:222` `2654:222` `2674:310` `2679:310`.

| Board | Node | Status |
|---|---|---|
| Hero v2 · Viora / Mink'a / Tranqui, 1440 | `2630:63` `2630:111` `2630:159` | Approved |
| Home v2 · hero + work, 1440 | `2630:207` | Hero approved, rest in progress |
| **Home v3 · complete, 1440** | `2639:292` | Superseded by Home v4, archived |
| **Home v4 · Hero v2.1, Garden recording, closing 7, 1440** | `2658:222` | Approved 2026-12-30; replaced by the Home with the first place block, deleted |
| **Home with the first place block (current), 1440 / 768 / 390** | `2826:804` `2826:1335` `2826:1855` | Approved 2026-12-31. Same Home as v4 plus the block, with the Experience rows of the site |
| **Hero v2.1 · Mink'a / Viora / Tranqui, 1440** | `2662:292` `2662:244` `2662:340` | Approved 2026-12-30 |
| Closing 6 · drawn Contact, quiet footer, 1440 | `2654:222` | Split approved; the drawing did not convince (2026-12-30) |
| Home v4 · 390 | `2694:331` | Same |
| Home v4 · 768 | `2700:310` | Same |
| About v2 · 390 | `2699:310` | Superseded by v3, archived |
| About v2 · 768 | `2699:598` | Superseded by v3, archived |
| Hero fit test · 360 × 640 | `2694:399` | Drawn 2026-12-30 |
| Work index `2743:7377`, project page (Viora) `2745:315`, Notes index `2744:259`, 1440 | see left | Proposed 2026-12-30 |
| About cover, sharp window over the blurred photo `2753:409`, 1440 | see left | Accepted 2026-12-31, with the window centred; replaces the large valley photo |
| Covers at 390: About `2759:409`, Work `2759:436`, Notes `2759:464`; the covers of Work and Notes at 1440 share the template | see left | Accepted 2026-12-31, with the window centred |
| Work: 1440 `2743:7377`, 768 `2764:409`, 390 `2764:916` | see left | Accepted 2026-12-31 |
| Project page with a flower, Viora: 1440 `2745:315`, 768 `2767:507`, 390 `2767:955` | see left | Accepted 2026-12-31 |
| Project page without a flower, ASM8: 1440 `2769:619`, 768 `2769:948`, 390 `2769:1277` | see left | Accepted 2026-12-31 |
| Notes: 1440 `2744:259`, 768 `2767:1399`, 390 `2767:1611` | see left | Accepted 2026-12-31 |
| Article: 1440 `2769:1602`, 768 `2769:1763`, 390 `2769:1920` | see left | Accepted 2026-12-31 |
| Links: 1440 `2769:2102`, 768 `2769:2161`, 390 `2769:2220` | see left | Accepted 2026-12-31 |
| Share cards, 1200 × 630: Home and pages `2822:17` (since 2026-12-31; before, `2779:833`), project with a flower `2779:841`, without a flower `2779:848`, article `2782:832` | see left | Accepted 2026-12-31; the article card with its cover inside a frame, `2779:854`, was not chosen |
| About hero with the hill at full width, daylight `2750:472` and backlit `2752:409` | see left | Rejected 2026-12-31: they broke O4 |
| About v2 · valley hero, 1440 | `2686:317` | Superseded by v3, archived |
| About v3 · 1440, 768, 390 | `2709:15` `2712:14` `2712:314` | Approved 2026-12-30 |
| Closing 6b · same, large name in pale green `#C7D9C9`, 1440 | `2674:310` | Comparison only; superseded by closing 7 |
| **Closing 7 · cloud forest, compact footer, 1440** | `2679:310` | Approved 2026-12-30 |
| Footers 1 to 4, 1440 | `2649:222` `2649:271` `2649:382` `2649:439` | Not chosen; the illustration of 2 lives on in closing 6 |
| Closing 5, 1440 | `2653:222` | Rejected |
| Nav comparison, neutral vs accent | `2633:156` | Reference; neutral won |
| Work card opened (Viora) | `2628:125` | Liked |
| Palette | `2628:156` | Liked |
| Home with landscape hero and sequencer | `2628:15` | Hero and sequencer rejected; its work card is liked |

## Home v3, as drawn (all Proposed)

Board `2639:292`, 2026-12-29. Only the hero is approved.

| Section | What it does | Accent |
|---|---|---|
| Hero | Approved v2, unchanged | the project's |
| Selected work | Moved right after the hero, which already points to it. Viora is drawn open, Mink'a and Tranqui closed | yellow, coral, lilac |
| What you get | Each promise opens in place to show how I do it. White ground, to break up the mist | violet, with Garden as the proof |
| Experience | Same content. The Inside line of each skill is always visible ("In how I build: …") | coral, picked up from the choir photo |
| About | The two photos that join into one, next to "I took things apart. Now I build them." | none, forest card |
| Notes | Same content | none |
| Contact | Dark, over a blurred pine macro (`DHrd65XSlt8-02`), so the forest of the hero returns before the footer | yellow on Send |
| Footer (rejected as drawn, see below) | The scene of the rejected landscape hero, in daylight: "Jahat" in pale mist green `#A9C2AB` behind the mountains and the town, on mist | none |

- **Footer: open, references first.** The daylight town photo at full width is **rejected for this place**: it broke O4 (1440 px, Instagram-compressed, sharp and full width), and the owner sees it working in About instead. Of the three versions the owner prefers the night one (`2641:534`), because it leaves only the silhouette of the mountains: an ornament for anyone, with an extra meaning for whoever knows Oxapampa. It is not final either.
- **This does not rule out landscapes or photos in the footer.** Owner: "no significa que descarte todas las fotos de paisajes o cualquier foto". Another photo, or this one used within O4 (small and sharp, or large as silhouette or blur), is still open. References come from the owner's Inspiration Garden (next list).
- **Footer references seen (2026-12-29), none chosen yet:**
  - [Zainab Kabira](https://zainabkabira.com/): dark drawn hills with flowers growing on the ridge, closing line above, links on the soil. Closest to the silhouette idea.
  - [Endcap](https://endcap.design/): an illustrated dusk scene inside the "Let's talk" band, plain light footer below it.
  - [Griflan](https://griflan.com/): dark ground, very large name, a line-drawn horizon as the only ornament.
  - [Michael Tsirakis](https://michaeltsirakis.com/): personal photos as a small stack of cards beside "Say hello"; a use of photos that fits O4.
  - Landscape images saved in the Garden: UGH Club (sharp mountain, blurred foreground), TrueEarth (photo in a frame, and inside a word), Aurora (landscape fading to dark).
- **Four footer proposals drawn (2026-12-29), all Proposed, waiting for the owner.** Row under the earlier footers on page `2628:14`. The ridge in 1 to 3 is traced from the owner's town photo (`DHme7_ysiya-01`), so it is the real skyline and has no resolution limit.
  - 1 `2649:222`: drawn ridge, pines and a few flowers, "Jahat" behind it, links on the soil (from Zainab Kabira).
  - 2 `2649:271`: Contact and a dusk landscape in one scene, light footer below, no large name (from Endcap). Replaces the Contact section too.
  - 3 `2649:382`: the ridge as lines that flatten toward the bottom, large name above (from Griflan).
  - 4 `2649:439`: light footer, large name, three small photos as cards, "Oxapampa, Peru" as new copy (from Michael Tsirakis).
- **Owner on the four footers (2026-12-29):** the illustration is interesting and works better as the background of the final call to action. The photo footer (4) convinced most, but three photos in a row still read as a photographer's portfolio, and they do not fit next to "open to an internship, Lima or remote": "la narrativa ahí no cuadra". The objection is to photos shown as a gallery without a reason, not to photos.
- **Closing 5 `2653:222` (rejected by the owner, 2026-12-29):** Contact over the drawn dusk of 2, then a light footer with the town photo the ridge was traced from. Owner: "ni queda estético", "¿qué aporta mostrar 'the same hills for real'? nada", and showing essentially the same thing in the call to action and the footer is an embarrassing redundancy. The new copy goes with it. Rule: the call to action and the footer never show the same subject, and an image must add something the page has not said yet.
- **Each thing where it contributes (approved by the owner, 2026-12-29):** the illustration belongs to the call to action and is the only image of the closing; the footer carries no photos and no landscape; the Oxapampa photos go to About, where "who are you?" is the question they answer. Owner: "cada cosa en donde aporta y no forzar narrativas".
- **Closing 6 `2654:222` (Proposed, waiting for the owner):** Contact over the drawn dusk of 2, then an image-free footer on mist: links at both ends (About included, as on the live site), "Jahat" from margin to margin, copyright and source link below. No new copy; the availability line is only in Contact.
- **Photos are graded into the brand's green (Proposed).** The owner on the first daylight footer: "los colores no están armonizados". Measured: mountains at hue 200 (blue), name at 126, Contact background at 91 (yellow-green). Both photos now map their light and dark tones from ink through forest to mist, keeping about 20 % of the original color, and the roofs drop to terracotta. Graded files: `design/oxapampa/graded/` (local only).
- **Name color:** pale, because in mist what is farther looks paler. The forest green version is beside the board (`2643:594`). Rejected: leaf `#318D3A`, too flat and saturated against a muted photo.
- **Dropped from Inside:** the layer annotations, the Garden's repository figures and the notes on how posts are published.
- **New copy to review:** the button "How I do it" and the four "In how I build" lines.
- The footer on the board has no About link; the live site has one, and it stays.

## Requested by the owner on 2026-12-30 (Accepted, desktop)

**Hero backgrounds take the palette of the project screenshot.** Owner: "que en el hero, las fotos de fondo tengan paletas de colores similares a las capturas de los proyectos, para que sea más armonioso". Drawn as Hero v2.1; the approved Hero v2 boards are untouched. Home v4 opens with the Mink'a hero.

| Project | Screenshot | New background (own photo, blurred) | Veil | Accent |
|---|---|---|---|---|
| Viora | olive and brown | insect on a golden leaf, `DGeqHUPMN7h-01` | `#1A1208` at 50 % | yellow `#E5BB46`, unchanged |
| Mink'a | white and green | white flowers, `DH7JDQ4MIf4-01` | `#0A200B` at 64 % | green `#32C86E`, its own button |
| Tranqui | navy | blue parrot, `DICHUKyO6Dr-01`, cropped to the head | `#081629` at 50 % | blue `#5AA5FA`, its own button |

- The veil was forest green on all three and tinted every photo; it now takes the darkest tone of each project.
- Lowest accent contrast sampled beside the headline: 3.8:1, blue on Tranqui (large text, needs 3:1).
- **The accent comes from the project too.** The first drawing kept coral and lilac; the owner corrected it: "no has actualizado los colores de acentuación". This replaces the flower as the source of the hero accent (O2, O5). Coral and lilac stay in the palette; coral still marks Experience and lilac "What you get". The project cards in Selected work follow the same accents.
- The accent mixes in OKLCH along the shorter hue arc: in OKLab, yellow to blue would cross grey.
- Consequence: the Viora state is brown, not green. So the owner decided on 2026-12-30 that **the wall opens with Mink'a (Accepted)**: Mink'a, Viora, Tranqui. It opens in the brand's green.
- Prototype with the new order, backgrounds and veils: `design/prototypes/hero-v2.1/` (local only). The approved `hero-v2/` is untouched.
- The opened Viora card in Selected work takes the same golden leaf and brown veil.

**What you get: a recording of the live Garden is the background of the whole section. Accepted (desktop), 2026-12-30.** Owner on the result: "me encanta. se muestra el producto real". Before that: "en lugar de una triste captura de pantalla [...] un video grabado de la aplicación", then, after seeing it inside the card: "lo quiero como fondo, no en una tarjeta". A video inside the card is **rejected**.

- Section `2658:320` in Home v4: full-bleed video, a veil in the Garden's own night violet (`#120E24`), light text, lilac `#BD90E0` as accent. The proof loses its card and sits at the lower right.
- The veil is almost solid under the text and nearly clear at the upper right, where the app is seen moving.
- The video is a slow drift over the canvas, forward and back, so the 20 s loop has no cut. No search in it: typing behind text distracts.
- It moves by itself for more than 5 s, so it carries a pause button (WCAG 2.2.2). Reduced motion should show the still frame.
- Files, local only, in `design/recordings/`: `garden-background.mp4` (1440 × 1200, 3.5 MB; lighten before shipping), its poster, `what-you-get-preview.mp4` (the section with the video moving) and the scripts in `src/`. `garden.mp4` is the first recording, with a search.
- The board shows a still frame: the Figma API cannot pair a GIF with its still image.
- Recorded a second time over an area of interfaces, dashboards and icons, because the first one put a stranger's face in the clear area. One face half hidden by a play button and one at the edge remain. The first take is kept as `garden-background-first.mp4`.

**Challenge for Change: first place.** Requested by the owner. Home v4 and `src/content/experience.json` (en, es, pt) now read "Hackathon, first place". The owner decided on 2026-12-30 to ship it with the redesign, not as a release of its own. The text names Willay (proposed early-warning system for mudslides in East Lima, team of six) and the owner's part: the alert protocol and the WhatsApp and SMS bot. Sources: the owner's LinkedIn post and Engram notes 593, 719 and 720. The owner keeps Willay out of Projects on purpose.

**Photo of the diploma (requested by the owner, 2026-12-30).** The hackathon entry shows it in the same photo slot as the choir, on the three Home boards (`2658:499`, `2700:603`, `2694:719`). Cropped to the paper and the hand, with a light color correction. Local file: `design/experience/hackathon-diploma.jpg` (1600 × 1000, git-ignored); at code time it goes to `src/content/experience/` with alt text in the three languages, because the diploma is in Spanish and small.

## Closing 7 (Accepted on desktop, 2026-12-30)

Owner on closing 6: "el cta debe refinarse, la ilustración actual está muy básica. el footer no me termina de convencer, lo de mi nombre en grande está como que ok pero idk".

- **What was wrong with the drawing:** the yellow sun brought back the golden hour that O1 replaced, the flowers read as clip art, and the tracing had flattened the ridge.
- **New scene:** cloud forest at first light. The skyline is **La Bella Durmiente**, the mountains the owner asked for after loving the style ("me encanta el estilo", 2026-12-30). It is measured pixel by pixel on the photo `DGQzZFPOTmk-01` and stored in `bella-durmiente.json`, at the photo's width and with heights raised 1.35 times. The overlaps between hills were checked in Google Earth, looking south (heading about 200°) from the center of Oxapampa: the hill of the Mirador La Florida stands in front of the dome, and the whole group fits in the photo. Nothing may cover or break that line: the sky behind it stays light and even, and the near slopes and trees stay below it. The forest is drawn tree by tree, with mist between the layers. The lights of the town in the valley are the only warm color besides Send.
- **It is generated by code**, not by an image model: `design/illustrations/cloud-forest/render.py` (local only). Tones are mapped through the brand ramp from ink to mist, so apart from the lights every color belongs to the palette. It also renders the closest trees as a separate layer, in case the mist or a parallax should move later.
- **Drawn again without grain (approved by the owner, 2026-12-31):** the grain and the dotted crowns read as noise, so the scene is clean, the folds of the hills carry the volume, and the town has more lights. Script in `design/illustrations/cloud-forest/v5/` (local only). The Figma boards show it since the same day.
- **The mist is the seam.** The scene fades into `#EFF3EE`, the footer's ground, so there is no hard cut and the footer still has no image.
- **Contact is centered**, like the hero, so the landscape keeps the full width. The three facts became one sentence. New copy to review: "I’m available now for an internship in frontend or product design engineering, in Lima or remote."
- **Footer without the large name:** it repeated what the navbar already says and competed with "Let’s talk". Wordmark, links and colophon in about 210 px instead of 928.
- **Tried and dropped:** the large name standing in the mist. It covered the town lights and the trees.

## About v2 (Accepted on desktop, 2026-12-30)

Board `2686:317`, a copy of the approved About (`2596:13`, untouched) in the Oxapampa palette. Copy unchanged except the headline and the photo caption.

- **Hero:** "About" stands behind the mountains of the Oxapampa valley. This is the effect the owner loved in the first landscape hero, in the page where the place is the answer.
- **O4 has an exception:** several posts are panoramas split in two. Joined, `DGV1eMZO_MQ-01/02` is 2880 px wide, enough for a sharp full-width hero at 1440. The pairs `DHJh8_du-zg`, `DHE1QjpOBAW` and `DGCM0festhS` join too.
- **Story:** one macro, the pine from above (`DHrd65XSlt8-02`), beside "I took things apart". It shows how something is put together, which is what the text says. New caption to review: "How a pine is put together. My photo."
- **Only those two.** More landscapes would turn the page into a photo portfolio, and the closing already has mountains.
- **Headline:** "I’m Jahat, a design engineer from Oxapampa, now in Lima, Peru." The owner confirmed it on 2026-12-30: "soy de oxapampa, pero actualmente vivo en Lima. eso no quita que mi identidad esté relacionada a oxapampa". The live site still says only Lima; en, es and pt change with the redesign.
- **Open:** the portrait still has golden light until the new one exists (3.1).
- Files, local only: `design/oxapampa/joined/`, with the script that joins, grades and cuts out the mountains.

## About v3, more photos (Accepted in the three sizes, 2026-12-30)

Boards `2709:15` (1440), `2712:14` (768) and `2712:314` (390), in the About section. About v2 (`2686:317`, `2699:598`, `2699:310`) is superseded and in the archive page. Requested by the owner: "en el about me si se podrían meter más fotos, tanto como card o como fondo, para darle más vida". It replaces the "Only those two" rule of v2; what stays is that each photo goes with something the text already says.

| Photo | Where | Reason |
|---|---|---|
| Oxapampa town, `DHme7_ysiya-01` | card in 2022–2023 | the municipality where the owner worked; the use the owner imagined for this photo |
| Parrot, `DICHUKyO6Dr-01` | card under the pine, offset right | color and character; the weakest link with the text |
| Ferns, `DHpL7CnsiQB-01` | dark, softened background of "How I work" | O4 allows macros as atmosphere; a dark pause in the middle of the page |
| Bionutricel brand guide, cover | card in 2019–2022 | requested by the owner: a graphic piece from Bionutricel. The guide is from 2026, so the caption gives the year |
| Choir solo, `upc-choir.jpg` | card beside Education | the entry names the Polyphonic Choir, and that column was empty |

- **Captions (owner, 2026-12-30):** "My photo." under every picture was repetitive. It is said once, under the first: "Macro of a pine branch. / I took the photos in this story." The rest only name what they show: "A parrot, up close.", "Oxapampa, from the hill.", "A solo with the UPC Polyphonic Choir." "How a pine is put together" was rejected as odd; plain descriptions win.
- **Bionutricel caption, confirmed by the owner:** "Bionutricel’s brand guide, 2026. I still design for them." No finished piece from 2019–2022 was found, only the previous logo. Mallku was left out: the label's original author is not recorded and its scenes are AI-generated.
- The choir photo also appears, smaller, in the Experience section of Home.
- Crops, local only: `design/oxapampa/about-v3/`.

## Hero copy (Accepted, 2026-12-30)

- **Headline:** "I design products and build them, / from first sketch to working code." The second line takes the accent.
- **Supporting line:** "Nothing gets lost between design and code: it looks right, it works, and it ships sooner."
- **Tranqui:** "An app concept for safer journeys in Lima." The previous line was a slogan and did not say what it is.
- **Rejected:** "I build products people actually use — designed and built by the same person." The three projects under it do not back it: Mink'a is a prototype with mock data, Viora reached testers, Tranqui is a course project, and two of them are team work. It is also the live headline, so en, es and pt change with the redesign.

## Notes: articles and posts from other networks (Accepted, 2026-12-30)

Nodes `2723:15` (1440), `2723:87` (768) and `2723:159` (390), inside the three Home boards. Requested by the owner: "estaría bueno que la sección de notas y artículos muestre mi nuevo artículo también, iba a ser una sección que muestre mis blogs y posts en otras redes". It picks up D15 of `portfolio-visual-design`.

- **Latest article:** "Nobody broke RSA-2048 (yet)…" (Dec 2, 2026, 6 min), with its own cover (`src/assets/covers/posts/nobody-broke-rsa-2048.jpg`, replaced on 2027-01-01, see O9).
- **One list below it**, not the two columns of D15: with two articles, a separate column would look empty. Each row has its source (Essay, LinkedIn), title, date and arrow: `→` for this site, `↗` for another network.
- **External post:** only the LinkedIn one about the hackathon, chosen by the owner (2026-12-30): "en el resto de redes no tengo nada interesante que mostrar". Row: "First place at Challenge for Change UPC 2026, with Willay", Dec 20, 2026 (read from the post id), "in Spanish", https://www.linkedin.com/posts/trinitybytes_challengeforchange-upc-gestiaejndelriesgo-ugcPost-7540542465129279488-YinF/. The X and YouTube rows are removed.
- **Order:** newest first in the list; the featured card is always the latest article of this site.
- **At code time:** external posts need a hand-picked content source (title, network, URL, date), read through `src/lib/content.ts`. No embeds or network APIs.

## Work card buttons (requested by the owner, 2026-12-30)

"See technical details" and "Hide technical details" replace "Look inside" and "Close it" in Home v4. Owner: "'look inside' puede que no se entienda mucho, mejor algo más claro como 'ver detalles técnicos'". In the dictionaries: es "Ver detalles técnicos" / "Ocultar detalles técnicos", pt "Ver detalhes técnicos" / "Ocultar detalhes técnicos". Rule: a button says what the visitor will find, not the concept behind it.

## Home v4 on mobile (Accepted, 2026-12-30)

Board `2694:331` (390 wide) and the fit test `2694:399` (360 × 640). Same copy and order as desktop, 20 px gutters, tap areas of 44 px on buttons and standalone links.

- **Hero:** one flat project screen with the portrait in front, at the right, so the project headline stays readable. The project name, controls and a full-width "See my work" sit at the bottom; the button is fully visible at 360 × 640. The line "So nothing gets lost between design and code…" is left out for space.
- **Technical details** open inside the card, below the cover, and the button that closes them is at the end.
- **What you get:** the Garden video becomes a window above its proof instead of a full background, because on a phone the text would cover all of it.
- **Closing:** own crop of the scene (`design/illustrations/cloud-forest/mobile.py`) so the whole Bella Durmiente fits in 390 px. Headline in four lines, shorter placeholder "What are you building?", as in the approved mobile board.
- **Experience:** the company goes on its own line, without the leading dot.

## Tablet boards and About on mobile (Accepted, 2026-12-30)

- **Tablet (768):** 40 px gutters and 48 px headings, from the previously approved tablet board. The hero keeps the desktop composition at 75%, with the active project on the right. "What you get" uses the video window, as on mobile.
- **Navigation:** Contact plus the menu button below desktop. With About added, all the links do not fit at 768.
- **About:** the valley photo has its own crop per size, so the word stays readable behind the ridge. On mobile the crop shows the right side of the valley.
- **Home About card on tablet:** photo below the text, so the waterfall inside the hands is not cropped out.
- **Closing on tablet:** own render, `design/illustrations/cloud-forest/tablet.py`.
- **Nav:** the desktop Home and the three hero states now have the About link, as the About page does.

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

## Requested by the owner on 2026-12-31, on the built site (waiting for the owner's review)

Owner: "me encanta pero necesitamos las transiciones del hero a lo siguiente y previa al cta final. ademas hay que regrabar le video de inspiration garden para que sea mas fluido, y que experience tenga el lado izquierdo fijo como en el anterior version".

- **Glow transitions.** The golden-hour edge of v1.2.0 comes back with the new grounds: it rises over the hero into Selected work, and pulls back from Contact at the end of Home and About. Desktop only (from 64.0625rem), no pin, nothing with reduced motion. On those two pages Contact starts `5rem + 18vh` from its top, so the light never rests on its copy. It is motion, so no Figma board shows it. After the owner's second review the light is the brand green instead of golden hour, and the first section waits for it before its content enters.
- **Garden recording, third take.** The second one was captured in real time and more than half of its frames were repeats. This one is captured frame by frame with the page's clock stopped (`design/recordings/src/record-loop.mjs`): 60 fps, 1200 frames, no repeats. The camera follows a closed ellipse at constant speed, so the 20 s loop neither cuts nor stops. The area has no large face in the part that is seen clearly.
- **Experience.** The left column stays while the list scrolls, as in v1.2.0. Windows up to 52rem high get a tighter column, so all of it fits.

## Known limits

- **The portrait is a placeholder.** Its golden light suits yellow, less so lilac.
- **The wall loops three projects, and only those appear in it (owner, 2026-12-30).** TourBench and Inspiration Garden left the backgrounds of the boards: Garden already has its own section, and the owner finds TourBench "un proyecto muy meh". Behind the active one stand the other two, in loop order. `design/prototypes/hero-v2.1/src/panels.py` renders the curved screens with the geometry of "Motion values".
- **The prototype's mobile layout is a draft without a board.** At 360 × 640 the main button is cut off.
- Without WebGL2 the prototype shows only the dark ground. The site needs a static fallback.
- Hero copy is approved (see "Hero copy"); the Spanish and Portuguese versions are still to be written.
