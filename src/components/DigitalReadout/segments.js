/* Draws numbers the way a seven-segment display does: seven bars that make an 8, some of them lit */

export const HEIGHT = 96;
const WIDTH = 54;
const THICKNESS = 10;
const GAP = 14;

/* Half the space between neighboring segments */
const NOTCH = 1.25;

const HALF = THICKNESS / 2;
const MIDDLE = HEIGHT / 2;

/* Each segment's corners. The outer edges are flat, and the ends are cut at an angle where they meet. */
const top = [
  [NOTCH, 0],
  [WIDTH - NOTCH, 0],
  [WIDTH - THICKNESS - NOTCH, THICKNESS],
  [THICKNESS + NOTCH, THICKNESS],
];
const upperLeft = [
  [0, NOTCH],
  [THICKNESS, THICKNESS + NOTCH],
  [THICKNESS, MIDDLE - HALF - NOTCH],
  [HALF, MIDDLE - NOTCH],
  [0, MIDDLE - NOTCH],
];
const middle = [
  [HALF + NOTCH, MIDDLE],
  [THICKNESS + NOTCH, MIDDLE - HALF],
  [WIDTH - THICKNESS - NOTCH, MIDDLE - HALF],
  [WIDTH - HALF - NOTCH, MIDDLE],
  [WIDTH - THICKNESS - NOTCH, MIDDLE + HALF],
  [THICKNESS + NOTCH, MIDDLE + HALF],
];

/* The rest are mirror images */
const flipAcross = (points) => points.map(([x, y]) => [WIDTH - x, y]);
const flipDown = (points) => points.map(([x, y]) => [x, HEIGHT - y]);

/* Named a to g, as they are on real displays: clockwise from the top, then the middle */
const SEGMENTS = {
  a: top,
  b: flipAcross(upperLeft),
  c: flipAcross(flipDown(upperLeft)),
  d: flipDown(top),
  e: flipDown(upperLeft),
  f: upperLeft,
  g: middle,
};

const LIT = {
  0: 'abcdef',
  1: 'bc',
  2: 'abdeg',
  3: 'abcdg',
  4: 'bcfg',
  5: 'acdfg',
  6: 'acdefg',
  7: 'abc',
  8: 'abcdefg',
  9: 'abcdfg',
  '-': 'g',
};

/* Heights of the dots in each mark. These go between two digits, instead of using one up. */
const MARKS = {
  '.': [HEIGHT - HALF],
  ',': [HEIGHT - HALF],
  ':': [MIDDLE - 18, MIDDLE + 18],
};

const drawSegment = (points, offset) => `M${points.map(([x, y]) => `${x + offset} ${y}`).join('L')}Z`;

/* A circle, as two half-circle arcs */
const drawDot = (y, offset) => {
  const arc = `a${HALF} ${HALF} 0 0 1`;
  return `M${offset} ${y}${arc} ${THICKNESS} 0${arc} ${-THICKNESS} 0Z`;
};

/**
 * The characters to show, with any empty digits added at the start.
 *
 * @param {number | string | null | undefined} value
 * @param {number} digits The fewest digits to have. Dots and colons don't count
 * @param {boolean} leadingZeros Fills the empty digits with zeros
 */
export const getText = (value, digits, leadingZeros) => {
  const text = String(value ?? '');
  const used = [...text].filter((character) => !(character in MARKS)).length;
  const missing = Math.max(Math.ceil(digits) - used, 0) || 0;
  // With nothing to show, zeros would look like a real reading
  if (!leadingZeros || text.trim() === '') return ' '.repeat(missing) + text;
  const sign = text.startsWith('-') ? '-' : '';
  return sign + '0'.repeat(missing) + text.slice(sign.length);
};

/**
 * SVG paths for the lit and unlit segments, and the width they need.
 *
 * @param {string} text
 */
export const drawText = (text) => {
  let x = 0;
  const lit = [];
  const unlit = [];

  [...text].forEach((character) => {
    if (character in MARKS) {
      lit.push(...MARKS[character].map((y) => drawDot(y, x)));
      x += THICKNESS + GAP;
      return;
    }
    const names = LIT[character] ?? '';
    Object.entries(SEGMENTS).forEach(([name, points]) => {
      (names.includes(name) ? lit : unlit).push(drawSegment(points, x));
    });
    x += WIDTH + GAP;
  });

  return { lit: lit.join(''), unlit: unlit.join(''), width: Math.max(x - GAP, 0) };
};
