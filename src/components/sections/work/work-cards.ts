/**
 * Opens and closes the Home project cards, one at a time. The state is `data-open` on the card; CSS does the
 * rest. The card that was clicked stays where the visitor was looking, whatever the others do to the layout.
 */
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Room for the fixed nav (68px) above a card whose top had scrolled out of view. */
const NAV_ROOM = 84;

export function startWorkCards(grid: HTMLElement) {
  const root = document.documentElement;
  const cards = [...grid.querySelectorAll<HTMLElement>('[data-work-card]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let last: ViewTransition | null = null;

  const setOpen = (card: HTMLElement, open: boolean) => {
    card.toggleAttribute('data-open', open);
    card.querySelector('[data-work-toggle]')?.setAttribute('aria-expanded', String(open));
  };

  function toggle(card: HTMLElement) {
    const opening = !card.hasAttribute('data-open');
    const top = Math.max(card.getBoundingClientRect().top, NAV_ROOM);
    for (const other of cards) setOpen(other, opening && other === card);
    scrollBy({ top: card.getBoundingClientRect().top - top, behavior: 'instant' });
    // The button ends up after the text it revealed, so reading continues from the new heading.
    card.querySelector<HTMLElement>(opening ? '[data-work-heading]' : '[data-work-toggle]')?.focus({ preventScroll: true });
  }

  function settle() {
    delete root.dataset.workMorph;
    // The page changed height: the reveals below have to measure again.
    ScrollTrigger.refresh();
  }

  for (const card of cards) {
    card.querySelector('[data-work-toggle]')?.addEventListener('click', () => {
      root.dataset.workMorph = '';
      if (reduced.matches || !document.startViewTransition) {
        toggle(card);
        requestAnimationFrame(settle);
        return;
      }
      const transition = document.startViewTransition(() => toggle(card));
      last = transition;
      transition.finished.finally(() => { if (last === transition) settle(); });
    });
  }
}
