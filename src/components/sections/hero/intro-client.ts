/**
 * Opens the Home in a circle from the portrait (lib/home-intro.ts sets the cover, Base.astro paints it).
 * It is a View Transition, like the page-to-page circle: the browser moves two pictures of the page, so phones
 * do not repaint the wall and the copy in every frame.
 */

/** Longest wait for the portrait and the wall, so the circle never opens on a half-painted hero. */
const WAIT = 900;
/** It leaves its centre sooner than the page-to-page curve: after a load, a still start reads as a hang. */
const OPEN = { duration: 1100, easing: 'cubic-bezier(0.65, 0, 0.2, 1)' };

/** `ready` settles when the wall can be seen. */
export async function playHomeIntro(hero: HTMLElement, ready: Promise<unknown>): Promise<void> {
  const root = document.documentElement;
  if (!('homeIntro' in root.dataset)) return;
  const portrait = hero.querySelector<HTMLImageElement>('[data-wall-portrait] img');
  await Promise.race([
    Promise.allSettled([portrait?.decode(), ready]),
    new Promise((done) => setTimeout(done, WAIT)),
  ]);
  // The safety timeout let go first, or the browser put the visitor back further down the page.
  if (!('homeIntro' in root.dataset)) return;
  if (scrollY > 0) {
    delete root.dataset.homeIntro;
    return;
  }

  const box = (portrait ?? hero).getBoundingClientRect();
  // The eyes: centred, near the top of the photo.
  const x = box.left + box.width / 2;
  const y = Math.min(innerHeight * 0.6, box.top + box.height * 0.12);
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  // Turns the default crossfade off (Base.astro).
  root.dataset.pageReveal = 'grow';
  const transition = document.startViewTransition(() => { delete root.dataset.homeIntro; });
  transition.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { ...OPEN, pseudoElement: '::view-transition-new(root)' },
    );
  }).catch(() => {}); // A hidden tab skips the transition: the page is already uncovered.
  await transition.finished.catch(() => {});
  delete root.dataset.pageReveal;
}
