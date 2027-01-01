/**
 * The three projects of the hero wall, in loop order (chosen by the owner, 2026-12-30). Accent and veil come
 * from the tokens `--project-<slug>` and `--veil-<slug>`; the line of each one is `home.hero.lines` in the
 * dictionary, and its name comes from the project entry.
 */
import type { ImageMetadata } from 'astro';
import minka from '../../../assets/hero/wall/minka.webp';
import minkaBackdrop from '../../../assets/hero/wall/minka-backdrop.webp';
import viora from '../../../assets/hero/wall/viora.webp';
import vioraBackdrop from '../../../assets/hero/wall/viora-backdrop.webp';
import tranqui from '../../../assets/hero/wall/tranqui.webp';
import tranquiBackdrop from '../../../assets/hero/wall/tranqui-backdrop.webp';

export type WallSlug = 'minka' | 'viora' | 'tranqui';

/**
 * `screen` is 1440 x 900; `backdrop` is one of the owner's photos, already blurred. `veil` darkens it in the hero;
 * `cardVeil` does it at the clear edge of the opened Work card, where the photo shows through.
 */
export const wallProjects: { slug: WallSlug; screen: ImageMetadata; backdrop: ImageMetadata; veil: number; cardVeil: number }[] = [
  { slug: 'minka', screen: minka, backdrop: minkaBackdrop, veil: 0.64, cardVeil: 0.55 },
  { slug: 'viora', screen: viora, backdrop: vioraBackdrop, veil: 0.5, cardVeil: 0.1 },
  { slug: 'tranqui', screen: tranqui, backdrop: tranquiBackdrop, veil: 0.5, cardVeil: 0.4 },
];
