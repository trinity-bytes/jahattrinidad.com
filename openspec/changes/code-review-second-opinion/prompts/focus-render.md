# Focus: rendering and animation

Read prompts/common.md first and follow it.

Your focus is everything that affects rendering, motion and runtime cost in the browser,
mobile first:

- Client scripts in `src/components/**`, `src/layouts/**`, `src/pages/**`, `src/lib/**` that run
  in the browser: scroll, resize, pointer, IntersectionObserver / ResizeObserver, rAF loops,
  timers, the lens (Outside/Inside) switch and drag, the hero intro, chat, nav.
- CSS in `src/styles/**` and component `<style>` blocks: animations, transitions, scroll-driven
  animations (`animation-timeline`), `will-change`, filters, masks, blend modes, backdrop-filter,
  large layers, properties that trigger layout or paint while animating.
- Layout thrash (read-after-write in the same frame), forced reflows, listeners never removed,
  work that keeps running when off-screen or when `prefers-reduced-motion` is set,
  View Transitions / Astro client router lifecycle (`astro:page-load`, `astro:after-swap`):
  listeners or observers registered again on every navigation without cleanup.
- Image and font loading that causes layout shift or raster flicker (sizes, decoding, priority).

Write your report to:
reports/render.md
