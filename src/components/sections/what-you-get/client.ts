/** What you get: the rows that open to say how it is done, and the recording behind them. */
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setPauseButton } from '../../ui/pause-button';

export function startRows(list: HTMLElement) {
  for (const row of list.querySelectorAll<HTMLElement>('[data-row]')) {
    const toggle = row.querySelector<HTMLButtonElement>('[data-row-toggle]');
    const panel = row.querySelector<HTMLElement>('[data-row-panel]');
    if (!toggle || !panel) continue;
    toggle.addEventListener('click', () => {
      const open = row.toggleAttribute('data-open');
      toggle.setAttribute('aria-expanded', String(open));
      // The page changed height: the reveals below have to measure again.
      void Promise.allSettled(panel.getAnimations().map((animation) => animation.finished)).then(() => ScrollTrigger.refresh());
    });
  }
}

/**
 * The still frame is always there; the video is requested only when the section comes near, and it stops when it
 * is out of view. With reduced motion or data saving on, nothing loads until the visitor presses play.
 */
export function startRecording(recording: HTMLElement) {
  const video = recording.querySelector('video');
  const sources = recording.querySelector('template');
  const button = recording.querySelector<HTMLButtonElement>('[data-recording-pause]');
  if (!video || !sources || !button) return;

  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches || connection?.saveData === true;
  let near = false;

  function sync() {
    setPauseButton(button!, paused);
    if (paused || !near) {
      video!.pause();
      return;
    }
    if (!video!.childElementCount) video!.append(sources!.content.cloneNode(true));
    video!.play().catch((error: DOMException) => {
      // The browser refused to start by itself (battery saver on iOS): offer play instead.
      if (error.name !== 'NotAllowedError') return;
      paused = true;
      setPauseButton(button!, paused);
    });
  }

  video.addEventListener('playing', () => { video.dataset.started = ''; }, { once: true });
  button.addEventListener('click', () => { paused = !paused; sync(); });
  new IntersectionObserver(([entry]) => { near = entry?.isIntersecting ?? false; sync(); }, { rootMargin: '50% 0px' }).observe(recording);
  sync();
}
