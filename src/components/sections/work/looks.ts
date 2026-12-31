/**
 * Accent, veil and photo of each featured project, in the order the Work page shows them. Three come from the
 * hero wall; the Garden is not on the wall, so its look is here: lilac over its own night violet. The other
 * projects share the site's own look (`plainLook`): the blurred hill, greens and white.
 */
import type { ImageMetadata } from 'astro';
import { wallProjects } from '../hero/projects';
import gardenBackdrop from '../../../assets/work/garden-backdrop.webp';
import hillBackdrop from '../../../assets/covers/hill-blurred.jpg';

export interface Look {
  accent: string;
  veil: string;
  backdrop: ImageMetadata;
  /** How much of the veil darkens the photo on the project's cover. */
  coverVeil: number;
  /** Fill of the main button of the cover. */
  button: string;
}
export interface ProjectLook extends Look {
  slug: string;
  /** How much of the veil covers the clear edge of an opened card, where the photo shows through. */
  cardVeil: number;
}

/** The accent for small text over the photo: some accents alone stay under 4.5:1 there. */
export const accentText = ({ accent }: Look): string => `color-mix(in srgb, ${accent} 62%, var(--white))`;

export const projectLooks: ProjectLook[] = [
  ...wallProjects.map(({ slug, backdrop, veil, cardVeil }) => ({
    slug, backdrop, cardVeil, coverVeil: veil, accent: `var(--project-${slug})`, button: `var(--project-${slug})`, veil: `var(--veil-${slug})`,
  })),
  { slug: 'inspiration-garden', backdrop: gardenBackdrop, cardVeil: 0.4, coverVeil: 0.5, accent: 'var(--flower-lilac)', button: 'var(--flower-lilac)', veil: 'var(--veil-garden)' },
];

export const plainLook: Look = { backdrop: hillBackdrop, coverVeil: 0, accent: 'var(--green-200)', button: 'var(--white)', veil: 'var(--green-950)' };
