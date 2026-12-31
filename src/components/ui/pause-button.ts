/** Switches a PauseButton between its two states: the icon and the accessible name change together. */
export function setPauseButton(button: HTMLButtonElement, paused: boolean) {
  button.toggleAttribute('data-paused', paused);
  button.setAttribute('aria-label', (paused ? button.dataset.play : button.dataset.pause) ?? '');
}
