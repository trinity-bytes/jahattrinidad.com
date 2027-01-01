/**
 * Build-time renderer of the social previews (Figma section "Share cards" `2779:832`): one card per
 * article (`2782:832`, or `2882:1178` with artwork of its own) and one per project (`2779:841` with its own color, `2779:848` without). The card of every
 * other page is a static export of `2822:17` in `public/og/default.jpg`.
 *
 * satori lays the text out as SVG paths and sharp composites it with the photos.
 *
 * The fonts are TTF copies of the site's own woff2 files, because satori does not read woff2. Paths resolve from
 * the project root: the build and `node --test` both run there, while `import.meta.url` would point into the
 * bundled output during `astro build`.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import satori from 'satori';
import sharp, { type OverlayOptions, type Sharp } from 'sharp';
import { displayWidth } from './display-width.ts';

export interface ArticleCard {
  /** Type and date, e.g. "Essay · Sep 18, 2026". Rendered upper-case, like every label. */
  label: string;
  title: string;
  signature: string;
  /** Absolute path of the photo that fills the right side and melts into the green under the title. */
  photo: string;
  /** Which part of a photo taller than the card stays in view: 0 is its top, 1 its bottom. */
  photoFocus?: number;
  /** Absolute path of a picture of the whole card, its own fade included. It replaces the photo and the green. */
  artwork?: string;
}

export interface ProjectCard {
  label: string;
  name: string;
  /** Host of the site, in the corner. */
  site: string;
  /** Hex color of the label. */
  accent: string;
  /** Absolute paths: the blurred photo behind, and the project's own screen. */
  backdrop: string;
  screen: string;
  veil: { color: string; opacity: number };
}

const WIDTH = 1200;
const HEIGHT = 630;
const MARGIN = 64;
const PHOTO_LEFT = 255;
const SCREEN = { left: 180, top: 330, width: 840, radius: 24 };

/** Hex value of a color token of `tokens.css`, given as `var(--name)`, so the cards never copy a color. */
export function tokenColor(value: string): string {
  const css = (tokens ??= readFileSync(resolve('src/styles/tokens.css'), 'utf8'));
  const name = /^var\((--[\w-]+)\)$/.exec(value)?.[1];
  if (!name) return value;
  const found = new RegExp(`${name}:\\s*([^;]+);`).exec(css)?.[1];
  if (!found) throw new Error(`${name} is not in tokens.css`);
  return tokenColor(found.trim());
}
let tokens: string | undefined;

/** The same mix as `color-mix(in srgb, <hex> <share>, white)`. */
export function mixWithWhite(hex: string, share: number): string {
  const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
  return `#${channels.map((channel) => Math.round(channel * share + 255 * (1 - share)).toString(16).padStart(2, '0')).join('')}`;
}

/** Baseline of Epilogue in a line as tall as its type, in em: (1 - ascent - descent) / 2 + ascent. */
const BASELINE = 0.7775;

/** Height of a capital, or of the dot of an "i", over the baseline, in em. */
const CAP = 0.75;
/** Where the letters may start: the label ends at 85. */
const NAME_TOP = 104;

/**
 * Size of a project's name: as wide as the margins allow and as tall as the room under the label, up to 270 px.
 * `gap` is the air between its baseline and the screen below: a name with letters that hang under the line needs
 * more, or its "y" reads as a "v".
 */
export function nameLayout(name: string) {
  const em = displayWidth(name);
  const air = /[gjpqyQ]/.test(name) ? 0.17 : 0.035;
  const size = Math.min(270, (WIDTH - 2 * MARGIN) / em, (SCREEN.top - NAME_TOP) / (CAP + air));
  const gap = size * air;
  return { size, width: size * em, gap, top: SCREEN.top - gap - size * CAP };
}

/**
 * Pieces of a title that never break inside: satori would split "zero-dependency" at its hyphen. The last two
 * words stay together when they are short, so no word is left alone on the last line.
 */
export function titlePieces(title: string): string[] {
  const words = title.trim().split(/\s+/);
  const tail = words.slice(-2).join('\u00a0');
  return words.length > 2 && tail.length <= 24 ? [...words.slice(0, -2), tail] : words;
}

type Fonts = { name: string; data: Buffer; weight: 500 | 600; style: 'normal' }[];
let fonts: Fonts | undefined;
const loadFonts = () => {
  const font = (file: string) => readFileSync(resolve('src/assets/og', file));
  return (fonts ??= [
    { name: 'Epilogue', data: font('epilogue-600.ttf'), weight: 600, style: 'normal' },
    { name: 'IBM Plex Mono', data: font('ibmplexmono-500.ttf'), weight: 500, style: 'normal' },
  ]);
};

/** Plain element objects instead of JSX: this module runs under `node --test` too. */
const text = (style: Record<string, unknown>, children: unknown) => ({ type: 'div', props: { style: { position: 'absolute', color: '#ffffff', ...style }, children } });
const mono = { fontFamily: 'IBM Plex Mono', fontWeight: 500, fontSize: 22, lineHeight: 1.3 };
const display = { fontFamily: 'Epilogue', fontWeight: 600 };

async function textLayer(children: ReturnType<typeof text>[]): Promise<Buffer> {
  const tree = { type: 'div', props: { style: { width: WIDTH, height: HEIGHT, display: 'flex', position: 'relative' }, children } };
  // satori's typings expect a ReactNode; the element objects above are that shape.
  return Buffer.from(await satori(tree as Parameters<typeof satori>[0], { width: WIDTH, height: HEIGHT, fonts: loadFonts() }));
}

const svg = (body: string, width = WIDTH, height = HEIGHT) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${body}</svg>`);
const jpeg = (base: Sharp, layers: OverlayOptions[]) => base.composite(layers).jpeg({ quality: 85, mozjpeg: true }).toBuffer();

/** Fills a box like `object-fit: cover`, keeping the given part of what does not fit in height. */
async function fill(file: string, width: number, height: number, focus = 0.5): Promise<Buffer> {
  const { width: w = width, height: h = height } = await sharp(file).metadata();
  const scale = Math.max(width / w, height / h);
  const [fullWidth, fullHeight] = [Math.max(width, Math.round(w * scale)), Math.max(height, Math.round(h * scale))];
  return sharp(file)
    .resize(fullWidth, fullHeight, { fit: 'fill' })
    .extract({ left: Math.round((fullWidth - width) / 2), top: Math.round((fullHeight - height) * focus), width, height })
    .removeAlpha()
    .png()
    .toBuffer();
}

export async function renderArticleCard({ label, title, signature, photo, photoFocus, artwork }: ArticleCard): Promise<Buffer> {
  const green = tokenColor('var(--green-950)');
  // A long title is smaller and wider, so it stays clear of the signature.
  const [size, width] = title.length > 64 ? [52, 680] : [60, 600];
  const stops = [[0, 1], [0.22, 1], [0.45, 0.86], [0.72, 0.38], [1, 0.08]].map(([offset, opacity]) => `<stop offset="${offset}" stop-color="${green}" stop-opacity="${opacity}"/>`);
  const fade = svg(`<defs><linearGradient id="f">${stops.join('')}</linearGradient></defs><rect width="100%" height="100%" fill="url(#f)"/>`);
  const [image, words] = await Promise.all([
    artwork ? fill(artwork, WIDTH, HEIGHT) : fill(photo, WIDTH - PHOTO_LEFT, HEIGHT, photoFocus),
    textLayer([
      text({ ...mono, left: MARGIN, top: 56, textTransform: 'uppercase' }, label),
      text(
        { ...display, left: MARGIN, top: 128, width, maxHeight: 6 * size * 1.08, overflow: 'hidden', display: 'flex', flexWrap: 'wrap', columnGap: size * 0.23, fontSize: size, lineHeight: 1.08, letterSpacing: size * -0.02 },
        titlePieces(title).map((piece) => ({ type: 'div', props: { style: { whiteSpace: 'nowrap' }, children: piece } })),
      ),
      text({ ...mono, left: MARGIN, top: 545 }, signature),
    ]),
  ]);
  if (artwork) return jpeg(sharp(image), [{ input: words }]);
  return jpeg(sharp({ create: { width: WIDTH, height: HEIGHT, channels: 3, background: green } }), [{ input: image, left: PHOTO_LEFT, top: 0 }, { input: fade }, { input: words }]);
}

export async function renderProjectCard({ label, name, site, accent, backdrop, screen, veil }: ProjectCard): Promise<Buffer> {
  const { size, width, gap } = nameLayout(name);
  const visible = HEIGHT - SCREEN.top;
  const [background, words, shot] = await Promise.all([
    fill(backdrop, WIDTH, HEIGHT),
    textLayer([
      text({ ...mono, left: MARGIN, top: 56, color: accent, textTransform: 'uppercase' }, label),
      text({ ...mono, right: MARGIN, top: 56 }, site),
      text({ ...display, left: (WIDTH - width) / 2, top: SCREEN.top - gap - size * BASELINE, fontSize: size, lineHeight: 1, letterSpacing: size * -0.04, whiteSpace: 'nowrap' }, name),
    ]),
    sharp(screen).resize(SCREEN.width).toBuffer().then((image) => sharp(image).extract({ left: 0, top: 0, width: SCREEN.width, height: visible })
      .composite([{ input: svg(`<rect width="${SCREEN.width}" height="${visible + SCREEN.radius}" rx="${SCREEN.radius}"/>`, SCREEN.width, visible), blend: 'dest-in' }]).png().toBuffer()),
  ]);
  const shadow = svg(`<defs><filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="32"/></filter></defs>
    <rect x="${SCREEN.left}" y="${SCREEN.top + 24}" width="${SCREEN.width}" height="${visible + 64}" rx="${SCREEN.radius}" fill-opacity="0.35" filter="url(#b)"/>`);
  // The veil is stronger along the top edge, where the small texts are.
  const shade = svg(`<defs><linearGradient id="t" x2="0" y2="1"><stop offset="0.12" stop-color="${veil.color}" stop-opacity="0.6"/><stop offset="0.4" stop-color="${veil.color}" stop-opacity="0"/></linearGradient></defs>
    <rect width="100%" height="100%" fill="${veil.color}" fill-opacity="${veil.opacity}"/><rect width="100%" height="100%" fill="url(#t)"/>`);
  return jpeg(sharp(background), [{ input: shade }, { input: words }, { input: shadow }, { input: shot, left: SCREEN.left, top: SCREEN.top }]);
}
