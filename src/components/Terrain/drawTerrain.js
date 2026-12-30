/* Distances are in grid squares. The viewer looks straight ahead, from this far above the ground. */
const VIEW_HEIGHT = 3;

/* How many rows of squares can be seen, and where the horizon is, as a fraction of the box's height */
const ROWS = 34;
const HORIZON = 0.36;

/* Height of the tallest hills, when `hills` is 1 */
const MAX_HILL = 6;

/* A random-looking number from 0 to 1, which is always the same for the same point */
const getRandom = (x, y) => {
  let hash = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  hash = Math.imul(hash ^ (hash >>> 13), 1274126177);
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967295;
};

const mix = (from, to, amount) => from + (to - from) * amount;
const smooth = (amount) => amount * amount * (3 - 2 * amount);

/* Blends between random points, for smooth slopes rather than spikes */
const getNoise = (x, y) => {
  const left = Math.floor(x);
  const top = Math.floor(y);
  const across = smooth(x - left);
  const down = smooth(y - top);
  return mix(
    mix(getRandom(left, top), getRandom(left + 1, top), across),
    mix(getRandom(left, top + 1), getRandom(left + 1, top + 1), across),
    down,
  );
};

/* Ground height at a grid point. It's lower along the middle, so the viewer never flies into a hill. */
const getGroundHeight = (column, row, hills) => {
  const shape = getNoise(column / 5, row / 5) * 0.75 + getNoise(column / 2 + 50, row / 2) * 0.25;
  const valley = 0.35 + 0.65 * smooth(Math.min(1, Math.abs(column) / 9));
  return shape * valley * hills * MAX_HILL;
};

/* Stars keep the same places in the sky, and there are more of them in a bigger one */
const drawStars = (context, width, skyHeight) => {
  const count = Math.round((width * skyHeight) / 700);
  for (let star = 0; star < count; star += 1) {
    const size = getRandom(star, 3) > 0.85 ? 2 : 1;
    context.globalAlpha = 0.25 + 0.75 * getRandom(star, 4);
    context.fillRect(getRandom(star, 1) * width, getRandom(star, 2) * skyHeight, size, size);
  }
};

/* Draws the ground as seen after flying a distance, from the farthest row to the nearest */
export const drawTerrain = (canvas, { distance, hills, stars, color }) => {
  const context = canvas.getContext('2d');
  const scale = window.devicePixelRatio || 1;
  const width = canvas.width / scale;
  const height = canvas.height / scale;
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.clearRect(0, 0, width, height);
  if (!width || !height) return;

  const zoom = width / 2;
  const horizon = height * HORIZON;

  // Flat ground is visible from this distance on. Hills can be visible nearer than that, so the rows
  // start right under the viewer.
  const near = (VIEW_HEIGHT * zoom) / (height - horizon);
  const firstRow = Math.floor(distance);
  const lastRow = Math.ceil(distance + near + ROWS);

  const getPoints = (row, columns) => {
    // Anything level with the viewer, or behind, can't be drawn in perspective
    const depth = Math.max(0.1, row - distance);
    const points = [];
    // Between whole numbers, so there's no line straight down the middle
    for (let column = 0.5 - columns; column < columns; column += 1) {
      const ground = getGroundHeight(column, row, hills);
      points.push([
        width / 2 + (column / depth) * zoom,
        horizon + ((VIEW_HEIGHT - ground) / depth) * zoom,
      ]);
    }
    return points;
  };

  // First, so the hills cover them
  if (stars) {
    context.fillStyle = color;
    drawStars(context, width, horizon);
  }

  context.strokeStyle = color;
  context.lineWidth = 1;
  context.lineJoin = 'round';

  for (let row = lastRow; row >= firstRow; row -= 1) {
    const depth = row - distance;
    // Only as many squares as fit across the box at this depth
    const columns = Math.ceil(depth + 1) + 1;
    const back = getPoints(row + 1, columns);
    const front = getPoints(row, columns);

    // Clears what's behind this row, so hills hide the ground beyond them
    context.globalAlpha = 1;
    context.globalCompositeOperation = 'destination-out';
    context.beginPath();
    [...front, ...[...back].reverse()].forEach(([x, y]) => context.lineTo(x, y));
    context.fill();

    // Each square's back edge, side and diagonal. The next row in front draws the front edge, as
    // it would erase half of the line if it was already there.
    context.globalCompositeOperation = 'source-over';
    context.globalAlpha = Math.min(1, Math.max(0, 1 - (depth - near) / ROWS)) ** 1.4;
    context.beginPath();
    back.forEach(([x, y]) => context.lineTo(x, y));
    front.forEach(([x, y], index) => {
      context.moveTo(x, y);
      context.lineTo(...back[index]);
      if (index > 0) context.lineTo(...front[index - 1]);
    });
    context.stroke();
  }
};
