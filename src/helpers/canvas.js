/* Clears a canvas, and returns what's needed to draw on it in CSS pixels */
export const startDrawing = (canvas) => {
  const context = canvas.getContext('2d');
  const scale = window.devicePixelRatio || 1;
  const width = canvas.width / scale;
  const height = canvas.height / scale;
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.clearRect(0, 0, width, height);
  return { context, width, height };
};

/* A random-looking number from 0 to 1, which is always the same for the same point */
export const getRandom = (x, y) => {
  let hash = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  hash = Math.imul(hash ^ (hash >>> 13), 1274126177);
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967295;
};

/* Stars keep the same places in the sky, and there are more of them in a bigger one */
export const drawStars = (context, width, height, color) => {
  const count = Math.round((width * height) / 700);
  context.fillStyle = color;
  for (let star = 0; star < count; star += 1) {
    const size = getRandom(star, 3) > 0.85 ? 2 : 1;
    context.globalAlpha = 0.25 + 0.75 * getRandom(star, 4);
    context.fillRect(getRandom(star, 1) * width, getRandom(star, 2) * height, size, size);
  }
};
