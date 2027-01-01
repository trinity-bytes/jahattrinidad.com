import type { ImageMetadata } from 'astro';

/** Shape of a project's screen on its cover: the capture's own, but never taller than 16:10. */
export const screenRatio = ({ width, height }: ImageMetadata): string => Math.max(1.6, width / height).toFixed(3);
