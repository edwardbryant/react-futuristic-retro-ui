import { startDrawing } from '../../helpers/canvas';

/* Radius of the screen inside the border, compared to the whole radar. The labels in Radar.jsx use it too. */
export const SCREEN = 0.82;

/* Radius of each part of the border, compared to the whole radar. The rest is room for the glow. */
const BORDER = { dots: 0.85, line: 0.875, clusters: 0.92, dashes: 0.965 };

const TURN = Math.PI * 2;
const RINGS = 4;
const TICKS = 60;

/* Lines from the center to the edge: one for each of the main compass directions, and one between each */
const GRID_LINES = 8;

/* How much of a turn the glow behind the sweep covers */
const TRAIL = 0.3;

/* A blip never fades completely, so it can always be found */
const FAINTEST = 0.2;

/* How much of a turn a blip's ring spreads for, just after the sweep passes it */
const RING_TURN = 0.15;

/*
 * Where a blip is from the center, as -1 to 1 across and down. Angles go clockwise from the top, as on a
 * compass. Anything past the edge is shown on it.
 */
export const getPosition = ({ angle, distance }) => {
  const radians = ((angle || 0) / 360) * TURN;
  const length = Math.min(Math.max(distance || 0, 0), 1);
  return { x: Math.sin(radians) * length, y: -Math.cos(radians) * length };
};

/* How long ago the sweep passed an angle, from 0 (just now) to 1 (a whole turn). Direction is 1 or -1. */
export const getAge = (angle, sweep, direction) => {
  const turns = (sweep - (angle || 0) / 360) * direction;
  return turns - Math.floor(turns);
};

/* Lights up as the sweep passes, then fades until it comes around again */
export const getBrightness = (age) => FAINTEST + (1 - FAINTEST) * (1 - age) ** 2;

const drawCircle = (context, x, y, radius) => {
  context.beginPath();
  context.arc(x, y, radius, 0, TURN);
};

/* Fills the dial with the color, then keeps only the part behind the sweep */
const drawTrail = (context, x, y, radius, sweep, direction) => {
  // Canvas angles start from the right instead of the top
  const mask = context.createConicGradient((sweep - 0.25) * TURN, x, y);
  const stops = [[0, 0.5], [TRAIL, 0], [1, 0]];
  stops.forEach(([turns, alpha]) => {
    mask.addColorStop(direction > 0 ? 1 - turns : turns, `rgb(0 0 0 / ${alpha})`);
  });
  drawCircle(context, x, y, radius);
  context.fill();
  context.globalCompositeOperation = 'destination-in';
  context.fillStyle = mask;
  context.fill();
  context.globalCompositeOperation = 'source-over';
};

const drawDial = (context, x, y, radius) => {
  context.lineWidth = 1;
  for (let ring = 1; ring <= RINGS; ring += 1) {
    context.globalAlpha = ring === RINGS ? 0.6 : 0.3;
    drawCircle(context, x, y, (radius * ring) / RINGS);
    context.stroke();
  }

  context.globalAlpha = 0.3;
  context.beginPath();
  for (let line = 0; line < GRID_LINES; line += 1) {
    const angle = (line / GRID_LINES) * TURN;
    context.moveTo(x, y);
    context.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
  }
  context.stroke();

  // Dashes around the inside of the edge, longer at every fifth one
  context.globalAlpha = 0.8;
  context.lineWidth = 1.5;
  context.beginPath();
  for (let tick = 0; tick < TICKS; tick += 1) {
    const angle = (tick / TICKS) * TURN;
    const start = radius * (tick % 5 === 0 ? 0.91 : 0.95);
    context.moveTo(x + Math.cos(angle) * start, y + Math.sin(angle) * start);
    context.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
  }
  context.stroke();
};

/* Runs a function at evenly spaced angles around a circle, about `gap` pixels apart */
const goAround = (radius, gap, run) => {
  const count = Math.max(Math.round((radius * TURN) / gap), 12);
  for (let index = 0; index < count; index += 1) run((index / count) * TURN);
};

/**
 * Draws the round border: from the outside, a ring of dashes, one of three-dot clusters, a line and dots.
 * It has its own canvas, as it never moves and keeps its color when the rest is in grayscale.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {{ color: string }} options
 */
export const drawBorder = (canvas, { color }) => {
  const { context, width } = startDrawing(canvas);
  const center = width / 2;
  const addDot = (radius, angle, size) => {
    const x = center + Math.cos(angle) * radius;
    const y = center + Math.sin(angle) * radius;
    context.moveTo(x + size, y);
    context.arc(x, y, size, 0, TURN);
  };
  context.fillStyle = color;
  context.strokeStyle = color;

  context.globalAlpha = 0.5;
  context.lineWidth = 1;
  context.beginPath();
  goAround(center * BORDER.dashes, 4, (angle) => {
    const start = center * BORDER.dashes - 1;
    context.moveTo(center + Math.cos(angle) * start, center + Math.sin(angle) * start);
    context.lineTo(center + Math.cos(angle) * (start + 2.5), center + Math.sin(angle) * (start + 2.5));
  });
  context.stroke();

  // Each cluster is two dots with a third outside them. They're bigger on a small radar, to make them out.
  const size = center * (center < 90 ? 0.018 : 0.013);
  const radius = center * BORDER.clusters;
  context.globalAlpha = 0.85;
  context.beginPath();
  goAround(radius, size * 5.2, (angle) => {
    const side = (size * 1.15) / radius;
    addDot(radius - size, angle - side, size);
    addDot(radius - size, angle + side, size);
    addDot(radius + size, angle, size);
  });
  context.fill();

  context.globalAlpha = 1;
  context.lineWidth = Math.max(center * 0.015, 1);
  drawCircle(context, center, center, center * BORDER.line);
  context.stroke();

  context.globalAlpha = 0.5;
  context.beginPath();
  goAround(center * BORDER.dots, 4, (angle) => addDot(center * BORDER.dots, angle, 0.6));
  context.fill();
};

/**
 * Draws everything inside the border: the dial, sweep and blips. The canvas is square.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {object} options
 * @param {{ angle: number, distance: number }[]} options.blips
 * @param {number} options.distance How far the sweep has gone, in turns from the top
 * @param {1 | -1} options.direction Which way it's going. 1 is clockwise
 * @param {boolean} options.isStill Shows every blip fully, as the sweep won't come around to light it up
 * @param {string} options.color
 */
export const drawRadar = (canvas, { blips, distance: sweep, direction, isStill, color }) => {
  const { context, width, height } = startDrawing(canvas);
  const x = width / 2;
  const y = height / 2;
  const radius = x * SCREEN;
  if (radius <= 0) return;

  context.globalAlpha = 1;
  context.fillStyle = color;
  context.strokeStyle = color;
  drawTrail(context, x, y, radius, sweep, direction);
  drawDial(context, x, y, radius);

  context.globalAlpha = 1;
  context.lineWidth = 1.5;
  context.beginPath();
  context.moveTo(x, y);
  context.lineTo(x + Math.sin(sweep * TURN) * radius, y - Math.cos(sweep * TURN) * radius);
  context.stroke();

  context.fillStyle = color;
  context.lineWidth = 1;
  blips.forEach((blip) => {
    const position = getPosition(blip);
    const blipX = x + position.x * radius;
    const blipY = y + position.y * radius;
    const age = isStill ? 0 : getAge(blip.angle, sweep, direction);
    context.globalAlpha = getBrightness(age);
    drawCircle(context, blipX, blipY, 3);
    context.fill();
    if (isStill || age > RING_TURN) return;
    context.globalAlpha = 1 - age / RING_TURN;
    drawCircle(context, blipX, blipY, 3 + 9 * (age / RING_TURN));
    context.stroke();
  });
  context.globalAlpha = 1;
};
