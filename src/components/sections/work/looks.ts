/**
 * Accent, veil and backdrop of each featured project, in the order the Work page shows them. Three come from the
 * hero wall; the Garden is not on the wall, so its look is here: lilac over its own night violet.
 */
import type { ImageMetadata } from 'astro';
import { wallProjects } from '../hero/projects';
import gardenBackdrop from '../../../assets/work/garden-backdrop.webp';

export interface ProjectLook {
  slug: string;
  accent: string;
  veil: string;
  backdrop: ImageMetadata;
  /** How much of the veil covers the clear edge of an opened card, where the photo shows through. */
  cardVeil: number;
}

export const projectLooks: ProjectLook[] = [
  ...wallProjects.map(({ slug, backdrop, cardVeil }) => ({ slug, backdrop, cardVeil, accent: `var(--project-${slug})`, veil: `var(--veil-${slug})` })),
  { slug: 'inspiration-garden', backdrop: gardenBackdrop, cardVeil: 0.4, accent: 'var(--flower-lilac)', veil: 'var(--veil-garden)' },
];
