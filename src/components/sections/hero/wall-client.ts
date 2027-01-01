/**
 * Runs the hero wall: autoplay, the project buttons, pause, drag and tap. Everything it moves is already in the
 * HTML (Hero.astro). When WebGL2 is missing or fails, `data-wall="static"` shows the flat screen image instead
 * and the controls keep working, without travel.
 */
import {
  WALL, colorBlend, hexChannels, mixAccent, panelAt, releaseTarget, shortestTurn, springStep, toOklch, wrap,
  type Motion, type WallGeometry,
} from '../../../lib/wall';
import { setPauseButton } from '../../ui/pause-button';
import { createWallRenderer, type WallRenderer, type WallTexture } from './wall-renderer';

/** Serialized by Hero.astro into `data-projects`. */
export interface WallData {
  slug: string;
  /** Screens by size: phones load the small one. */
  screen: string;
  screenSmall: string;
  avifSmall: string;
  backdrop: string;
  veil: number;
  /** Read out when the visitor picks the project. */
  announcement: string;
}

const find = <T extends Element>(root: ParentNode, selector: string): T => {
  const element = root.querySelector<T>(selector);
  if (!element) throw new Error(`The hero is missing ${selector}`);
  return element;
};

/** Settles when the wall, or the still screen in its place, can be seen. */
export function startWall(hero: HTMLElement): Promise<void> {
  const canvas = find<HTMLCanvasElement>(hero, '[data-wall-canvas]');
  const stage = find<HTMLElement>(hero, '[data-wall-stage]');
  const portrait = find<HTMLElement>(hero, '[data-wall-portrait]');
  const still = find<HTMLImageElement>(hero, '[data-wall-still]');
  const backdrop = find<HTMLImageElement>(hero, '[data-wall-backdrop]');
  const controls = find<HTMLElement>(hero, '[data-wall-controls]');
  const pauseButton = find<HTMLButtonElement>(hero, '[data-wall-pause]');
  const live = find<HTMLElement>(hero, '[data-wall-live]');
  const articles = [...hero.querySelectorAll<HTMLElement>('[data-wall-project]')];
  const dots = [...hero.querySelectorAll<HTMLButtonElement>('[data-wall-dot]')];
  const fills = dots.map((dot) => find<HTMLElement>(dot, 'i'));

  const projects = JSON.parse(hero.dataset.projects ?? '[]') as WallData[];
  const count = projects.length;
  const phone = matchMedia('(max-width: 47.99rem)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tokens = getComputedStyle(hero);
  const accents = projects.map(({ slug }) => toOklch(tokens.getPropertyValue(`--project-${slug}`)));
  const veils = projects.map(({ slug }) => hexChannels(tokens.getPropertyValue(`--veil-${slug}`)));

  let target = 0;
  let motion: Motion = { position: 0, velocity: 0 };
  /** Share of the active project's time already spent. */
  let progress = 0;
  let paused = reduced.matches;
  /** The keyboard is on the controls: the wall waits, or the button would change under the visitor. */
  let held = false;
  let onScreen = true;
  let shown = 0;
  let dirty = true;
  let running = false;
  let renderer: WallRenderer | null = null;
  let geometry: WallGeometry = { focal: 1, centerX: 0, offset: 0, flat: false };
  let drag: { x: number; startX: number; time: number; velocity: number; from: number } | null = null;

  const isStatic = () => renderer === null;

  function show(index: number) {
    if (index === shown) return;
    shown = index;
    articles.forEach((article, i) => article.toggleAttribute('data-active', i === index));
    dots.forEach((dot, i) => (i === index ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current')));
  }

  function measure() {
    const box = hero.getBoundingClientRect();
    const flat = phone.matches;
    const pixelRatio = Math.min(2, devicePixelRatio || 1);
    if (flat) {
      const panel = stage.getBoundingClientRect();
      geometry = { focal: panel.width / WALL.panelArc, centerX: panel.left - box.left + panel.width / 2, offset: 0, flat };
      renderer?.resize(box.width, box.height, { ...geometry, centerY: panel.top - box.top + panel.height / 2, radius: 14, pixelRatio });
    } else {
      // Tied to the portrait, so the screens pass behind the shoulders at every size.
      const person = portrait.getBoundingClientRect();
      const focal = Math.max(person.height * 0.767, Math.min(box.width * 0.479, person.height * 0.95));
      geometry = { focal, centerX: box.width / 2, offset: WALL.offset, flat };
      renderer?.resize(box.width, box.height, { ...geometry, centerY: person.top - box.top + person.height * 0.231, radius: focal * 0.028, pixelRatio });
    }
    dirty = true;
    run();
  }

  function paint() {
    renderer?.draw(motion.position);
    const left = wrap(Math.floor(motion.position), count);
    const right = wrap(left + 1, count);
    const t = colorBlend(motion.position);
    hero.style.setProperty('--wall-accent', `rgb(${mixAccent(accents[left], accents[right], t).join(' ')})`);
    hero.style.setProperty('--wall-ground', veils[left].map((c, i) => Math.round(c + (veils[right][i] - c) * t)).join(' '));
    show(wrap(Math.round(motion.position), count));
  }

  /** Without travel: reduced motion fades the wall out and back; the static screen just changes. */
  function jump() {
    motion = { position: target, velocity: 0 };
    dirty = true;
    run();
    if (!isStatic()) return;
    const project = projects[wrap(target, count)];
    still.src = phone.matches ? project.screenSmall : project.screen;
    backdrop.src = project.backdrop;
  }

  function go(panel: number, byVisitor = false) {
    target = panel;
    progress = 0;
    if (byVisitor) live.textContent = projects[wrap(panel, count)].announcement;
    if (isStatic()) jump();
    else if (reduced.matches) {
      canvas.style.opacity = '0';
      setTimeout(() => { jump(); canvas.style.opacity = ''; }, 170);
    }
    run();
  }

  function setPaused(value: boolean) {
    paused = value;
    setPauseButton(pauseButton, value);
    run();
  }

  let last = 0;
  function frame(now: number) {
    if (!onScreen) { running = false; return; }
    const seconds = Math.min(0.05, (now - last) / 1000);
    last = now;
    let settling = false;
    if (!drag) {
      if (!paused && !held) {
        progress += (seconds * 1000) / WALL.dwell;
        if (progress >= 1) go(target + 1);
      }
      if (!isStatic() && !reduced.matches) {
        const rest = target + WALL.drift * progress;
        motion = springStep(motion, rest, seconds);
        settling = Math.abs(rest - motion.position) + Math.abs(motion.velocity) > 1e-4;
        if (settling) dirty = true;
      }
    }
    const active = wrap(target, count);
    fills.forEach((fill, i) => { fill.style.transform = `scaleX(${i !== active ? 0 : paused ? 1 : Math.min(1, progress)})`; });
    if (dirty) { dirty = false; paint(); }
    // Finish a manual turn even when paused. Drag and resize events wake the wall themselves.
    if (settling || (!paused && !held && !drag)) requestAnimationFrame(frame);
    else running = false;
  }
  function run() {
    if (running || !onScreen) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }

  pauseButton.addEventListener('click', () => setPaused(!paused));
  dots.forEach((dot, i) => dot.addEventListener('click', () => go(target + shortestTurn(target, i, count), true)));
  controls.addEventListener('focusin', (event) => { held = event.target instanceof Element && event.target.matches(':focus-visible'); });
  controls.addEventListener('focusout', () => { held = false; run(); });
  reduced.addEventListener('change', () => { if (reduced.matches) { setPaused(true); jump(); } });

  canvas.addEventListener('pointerdown', (event) => {
    if (event.button || isStatic()) return;
    canvas.setPointerCapture(event.pointerId);
    drag = { x: event.clientX, startX: event.clientX, time: event.timeStamp, velocity: 0, from: target };
    canvas.toggleAttribute('data-dragging', true);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const panels = -(event.clientX - drag.x) / (geometry.focal * 0.78);
    const seconds = Math.max(1, event.timeStamp - drag.time) / 1000;
    drag.velocity += (panels / seconds - drag.velocity) * 0.35;
    if (!reduced.matches) { motion.position += panels; dirty = true; run(); }
    drag.x = event.clientX;
    drag.time = event.timeStamp;
  });
  const drop = (event: PointerEvent) => {
    if (!drag) return;
    const { startX, from, time, velocity } = drag;
    drag = null;
    canvas.toggleAttribute('data-dragging', false);
    // The browser took the gesture (a vertical scroll): settle on the nearest panel.
    if (event.type === 'pointercancel') return go(Math.round(motion.position));
    const distance = event.clientX - startX;
    if (Math.abs(distance) < 6) return go(panelAt(event.clientX - hero.getBoundingClientRect().left, geometry, motion.position), true);
    if (reduced.matches) return go(from - Math.sign(distance), true);
    // Held still before letting go: no throw.
    motion.velocity = event.timeStamp - time > 80 ? 0 : Math.max(-6, Math.min(6, velocity));
    go(releaseTarget({ ...motion, from }), true);
  };
  canvas.addEventListener('pointerup', drop);
  canvas.addEventListener('pointercancel', drop);

  // Off screen the wall stops completely: no frames, no battery.
  new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; run(); }).observe(hero);
  new ResizeObserver(measure).observe(hero);

  function useStill() {
    renderer = null;
    hero.dataset.wall = 'static';
    jump();
    run();
  }
  async function useWall(entrance: boolean) {
    const textures: WallTexture[] = projects.map((project, i) => ({
      screen: phone.matches ? project.screenSmall : project.screen,
      avif: phone.matches ? project.avifSmall : undefined,
      backdrop: project.backdrop,
      veil: [...veils[i], project.veil],
    }));
    renderer = await createWallRenderer(canvas, textures);
    if (!renderer) return useStill();
    // The panels are placed from the text above them, so the final font has to be there.
    await document.fonts.ready;
    measure();
    if (entrance && !reduced.matches) motion.position = target - WALL.intro;
    paint();
    hero.dataset.wall = 'ready';
    run();
  }
  canvas.addEventListener('webglcontextlost', (event) => { event.preventDefault(); useStill(); });
  canvas.addEventListener('webglcontextrestored', () => { useWall(false).catch(useStill); });

  setPaused(paused);
  return useWall(true).catch(useStill);
}
