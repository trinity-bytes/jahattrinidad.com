/** What you get: the recording of the Garden behind the section. */
import { setPauseButton } from '../../ui/pause-button';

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
