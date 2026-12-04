# Rendering and motion review — `develop` at `03fefcf`

## Summary

Fix the mobile menu scrim first: a quick reopen leaves the menu visibly open but its backdrop fully transparent. This reproduced in Chromium.
The hero intro has a separate cancellation gap when a visitor enables reduced motion during page load. The async path is present in source; its on-screen effect was not measured.
Neither finding establishes a recurrence of mobile raster flicker. This review used source and a local copy of existing `dist/`; it ran neither `npm run build` nor `npm run check` and collected no physical-phone GPU trace.

## Findings

| ID | Title | Severity | Confidence | Effort | Path:line |
|---|---|---|---|---|---|
| R1 | Reopening the mobile menu during close leaves the backdrop invisible | medium | confirmed | S | `src/components/sections/Nav.astro:158–182` |
| R2 | Enabling reduced motion mid-load does not cancel the hero intro | medium | likely | M | `src/components/sections/Hero.astro:493–499, 532–590, 622–629` |

### R1 — Reopening the mobile menu during close leaves the backdrop invisible

**Evidence.** On the built home page in headless Chromium 158.0.8127.107 at 390 × 844, with motion enabled, the scrim had computed opacity `1` after a normal open. Reopening 115.7 ms into a close gave opacity `0.960403`; at 567.5 ms after close it was `0`, even though the button had `aria-expanded="true"` and the menu had `hidden=false`. The scrim's animation was `finished`, held at 320 ms with `fill: forwards`. The served nav bundle matched the relevant source logic; the entire build was not checked for freshness.

**Mechanism and failure scenario.** Close starts two animations (`Nav.astro:173–175`), one on the sheet and one on the scrim. Reopen cancels only the sheet (`:158–161`). That rejects its `finished` promise, skipping the cleanup that normally cancels the scrim effect (`:176–182`). A visitor who changes their mind during the 320 ms close sees the background undimmed, although it is still unavailable for interaction.

**Fix direction.** Retain the scrim's closing animation and cancel it alongside the sheet's on reopen. Keep the existing normal-close cleanup and the approved timings; no visual redesign is needed.

**Verify.** At mobile width, open fully, close, reopen about 100 ms later, then wait until the opening animation completes. Assert `aria-expanded="true"`, `hidden=false`, scrim opacity `1`, and no retained opacity-zero effect. Then close normally and check that the menu becomes hidden and background interaction returns.

### R2 — Enabling reduced motion mid-load does not cancel the hero intro

**Evidence and mechanism.** `playIntro()` waits for image decoding or a 500 ms timeout (`Hero.astro:493–499`), then creates the GSAP timeline (`:532–585`). It is invoked within `gsap.matchMedia()` (`:589–590`), but the timeline is created **after** the await: GSAP restores its recording context when the synchronous callback returns (`node_modules/gsap/src/gsap-core.js:2906–2919`). The cleanup removes the intro marker and handles parallax resources but does not own that timeline or invalidate its pending creation (`Hero.astro:622–629`).

**Failure scenario.** A visitor who already prefers reduced motion takes the static path. The gap is a visitor enabling it *during* the decode wait or circular reveal: the old continuation can still start the intro, or the running timeline can continue changing clipping, transforms and opacity after cleanup. This is a source finding, not a measured prevalence or frame-time claim. The live-toggle probe did not run because its temporary browser fixture was no longer available.

**Fix direction.** Give each invocation an active flag checked after decoding and a handle to its timeline. On cancellation, invalidate the pending start and revert any active intro-owned inline styles to the static, fully visible state. Killing a partially completed timeline without restoring those styles could freeze the hero mid-reveal.

**Verify.** On fresh Outside home loads, emulate `reduce` (1) while decode is deliberately delayed and (2) midway through the reveal. Sample the hero clip and intro-owned layer styles after cancellation and again past the original finish time. In both cases the hero should stay fully visible with no subsequent intro writes. Compare with a fresh reduced-motion load and retain the ordinary no-preference intro as a control.

## Checked and fine

- **Home scroll spy:** Chromium's measured observer root for `Nav.astro:252` was y=253–254 at 390 × 844 and y=117–117 at 844 × 390, consistent with the intended 30%-height reading line. No Chromium geometry defect reported. This was not a Firefox/WebKit test or a new full-scroll parity test.
- **Scroll and navigation lifetime:** Hero (`Hero.astro:602–629`), PageHero (`PageHero.astro:395–411`), Contact (`Contact.astro:99–127`) and Footer (`Footer.astro:70–88`) retain native scroll paths where supported. `src/lib/page-transition.ts:7–14` and `src/layouts/Base.astro:58–63` use cross-document navigation, not an Astro client router repeatedly initializing the same document.
- **Pointer work and layers:** Lens drag schedules work on demand and tears down its preview/scroll listener (`Lens.astro:145–193`); Magnetic batches geometry reads and stops its loop when settled (`Magnetic.astro:35–101`). Static masks, filters and grain alone are not evidence of recurring paint cost. Nothing here overturns the earlier measurements on the full lens preview, background mask or touch name tilt.
- **Reveal, glow and chat:** Motion gates and cleanup are present in `Reveal.astro:105–174` and `GlowTransition.astro:94–169`. Chat's measured-height movement (`contact/chat-client.ts:117–144`) is bounded to 240 ms and implements an approved layout change; no evidence here warrants replacing it.
- **Images and fonts:** Inspected hero picture sources, intrinsic sizing, WebP fallbacks and local WOFF2 configuration (`astro.config.mjs:35–72`; `Base.astro:81–83`). No new loading defect established; CLS and image rasterization were not measured. The earlier cover-width decision stands.
