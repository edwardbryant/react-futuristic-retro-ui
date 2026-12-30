import { drawStars, startDrawing } from '../../helpers/canvas';

/* How many squares the surface is split into, from pole to pole and all the way around */
const BANDS = 14;
const SLICES = 22;

/* How visible the far side is, through the planet */
const FAR_OPACITY = 0.3;

/* A point on a planet with a radius of 1. x is right, y is down, and z is toward the viewer. */
const getPoint = (band, slice, turned) => {
  const latitude = (band / BANDS - 0.5) * Math.PI;
  const longitude = (slice / SLICES + turned) * 2 * Math.PI;
  return {
    x: Math.cos(latitude) * Math.sin(longitude),
    y: Math.sin(latitude),
    z: Math.cos(latitude) * Math.cos(longitude),
  };
};

/* The sides and diagonal of every square, as pairs of points */
const getLines = (turned) => {
  const lines = [];
  for (let band = 0; band < BANDS; band += 1) {
    for (let slice = 0; slice < SLICES; slice += 1) {
      const corner = getPoint(band, slice, turned);
      lines.push([corner, getPoint(band + 1, slice, turned)]);
      // The first band's top side is only a point, at the pole
      if (band > 0) {
        lines.push([corner, getPoint(band, slice + 1, turned)]);
        lines.push([corner, getPoint(band + 1, slice + 1, turned)]);
      }
    }
  }
  return lines;
};

/* Draws the planet after a number of turns */
export const drawPlanet = (canvas, { distance: turned, scale, stars, color }) => {
  const { context, width, height } = startDrawing(canvas);
  const radius = (Math.min(width, height) / 2) * scale;
  if (stars) drawStars(context, width, height, color);
  if (radius <= 0) return;

  const drawLines = (lines, opacity) => {
    context.globalAlpha = opacity;
    context.beginPath();
    lines.forEach(([from, to]) => {
      context.moveTo(width / 2 + from.x * radius, height / 2 + from.y * radius);
      context.lineTo(width / 2 + to.x * radius, height / 2 + to.y * radius);
    });
    context.stroke();
  };

  // The planet hides the stars behind it
  context.globalAlpha = 1;
  context.globalCompositeOperation = 'destination-out';
  context.beginPath();
  context.arc(width / 2, height / 2, radius, 0, 2 * Math.PI);
  context.fill();

  context.globalCompositeOperation = 'source-over';
  context.strokeStyle = color;
  context.lineWidth = 1;
  const lines = getLines(turned);
  const isNear = ([from, to]) => from.z + to.z > 0;
  drawLines(lines.filter((line) => !isNear(line)), FAR_OPACITY);
  drawLines(lines.filter(isNear), 1);
};
