/**
 * How wide a name is in Epilogue 600 at -0.04em, the display type of the covers, in em. The CSS divides the room
 * it has by this number, so any name fills its cover without measuring it in the browser.
 *
 * Advance widths in thousandths of an em, read from `src/assets/og/epilogue-600.ttf`.
 */
const ADVANCES: Record<number, string> = {
  170: "'", 250: ' ', 258: 'i', 259: '’', 261: 'I', 266: 'j', 272: 'l', 280: '.', 429: 'f', 440: '1', 441: 'r', 466: '-', 467: 't',
  504: 'z', 516: 'L', 531: '7', 547: 'F', 548: 'y', 551: 'v', 553: 'k', 562: 'E', 564: 's', 570: 'J', 573: 'T', 574: 'Z', 575: 'x',
  588: '0', 589: '4', 597: '9', 598: '5', 601: '2', 604: 'P', 607: '3', 610: '6', 611: 'S', 617: 'Y', 622: 'a', 623: 'Ru', 624: 'g',
  630: 'B', 633: 'c', 634: 'Vn', 635: 'h', 636: 'K', 638: '8', 640: 'X', 649: 'dq', 650: 'e', 651: 'A', 652: 'bp', 654: 'o', 656: 'D',
  666: 'U', 681: 'H', 692: 'C', 707: 'G', 714: 'N', 728: 'OQ', 729: '&', 803: 'w', 883: 'M', 917: 'Wm',
};
const LETTER_SPACING = -40;

const advanceOf = new Map(Object.entries(ADVANCES).flatMap(([advance, characters]) => [...characters].map((character) => [character, Number(advance)] as const)));

export function displayWidth(text: string): number {
  // Accents add no width: "í" is measured as "i".
  const characters = [...text.normalize('NFD').replace(/\p{M}/gu, '')];
  const total = characters.reduce((sum, character) => {
    const advance = advanceOf.get(character);
    if (advance === undefined) throw new Error(`"${character}" in "${text}" has no width in display-width.ts`);
    return sum + advance + LETTER_SPACING;
  }, 0);
  return total / 1000;
}
