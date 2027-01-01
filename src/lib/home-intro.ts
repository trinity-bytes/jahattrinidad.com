/**
 * Home load intro: the page opens in a circle from the owner's portrait, with the same View Transition circle
 * that opens every other page (page-transition.ts). Owner, 2026-12-31: "hay que recuperar la transición inicial
 * de mostrar la página, la del círculo".
 *
 * Two parts. The inline head script below sets `html[data-home-intro]` before the first paint, and Base.astro
 * covers the page with its own ground while it is there. hero/intro-client.ts takes the cover off in the circle.
 */

/** The page is uncovered after this long if the hero script never arrives (slow network, an error). */
export const INTRO_TIMEOUT = 2500;

type Load = {
  /** Reduced motion is on. */
  reduced: boolean;
  /** The browser has same-document View Transitions. */
  supported: boolean;
  /** The page arrives through the page transition: its circle is already opening this page. */
  arriving: boolean;
  /** `location.hash`: the visitor goes to a section, not to the top. */
  hash: string;
};

/**
 * Whether this load of the Home opens in the circle.
 * Serialized into the inline script with `toString()`, so it MUST NOT reference anything outside itself.
 */
export function playsIntro(load: Load): boolean {
  return load.supported && !load.reduced && !load.arriving && !load.hash;
}

/** The inline `<head>` script. It goes after pageTransitionScript(), which sets `data-page-reveal`. */
export function homeIntroScript(): string {
  return (
    '(function(){try{var root=document.documentElement;' +
    `var plays=${playsIntro.toString()};` +
    "if(!plays({reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,supported:'startViewTransition' in document,arriving:'pageReveal' in root.dataset,hash:location.hash}))return;" +
    "root.dataset.homeIntro='';" +
    `setTimeout(function(){delete root.dataset.homeIntro},${INTRO_TIMEOUT});` +
    '}catch(_){}})();'
  );
}
