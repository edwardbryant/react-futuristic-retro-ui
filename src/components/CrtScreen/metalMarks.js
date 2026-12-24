/* Works out where the marks on the metal border go. Seeded, so they're the same on every visit. */

const SCRATCH_SEED = 5150;

/* One scratch for this many square pixels of metal */
const SCRATCH_AREA = 2600;

/* Like Math.random, but always gives the same numbers for the same seed (mulberry32) */
const createRandom = (seed) => {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/* Must match --frame-width in CrtScreen.module.css */
const getFrameWidth = (width, height, maxFrameWidth) =>
  Math.min(maxFrameWidth, Math.min(width, height) * 0.15);

/* Short, slightly curved lines, each starting somewhere on the border */
export const getScratches = (width, height, maxFrameWidth) => {
  const random = createRandom(SCRATCH_SEED);
  const between = (min, max) => min + random() * (max - min);
  const frame = getFrameWidth(width, height, maxFrameWidth);
  const sideHeight = height - 2 * frame;
  const horizontalArea = 2 * width * frame;
  const area = horizontalArea + 2 * sideHeight * frame;

  const getStart = () => {
    const farSide = random() < 0.5;
    if (random() * area < horizontalArea) {
      return [between(0, width), between(0, frame) + (farSide ? height - frame : 0)];
    }
    return [between(0, frame) + (farSide ? width - frame : 0), frame + between(0, sideHeight)];
  };

  return Array.from({ length: Math.round(area / SCRATCH_AREA) }, () => {
    const [x, y] = getStart();
    // Most run roughly along the grain of the metal, and the rest go in any direction
    const angle = random() < 0.6 ? between(-0.35, 0.35) : between(0, Math.PI * 2);
    const length = random() < 0.85 ? between(6, 34) : between(40, 110);
    const bend = between(-0.12, 0.12) * length;
    const dx = Math.cos(angle) * length;
    const dy = Math.sin(angle) * length;
    const curveX = dx / 2 - Math.sin(angle) * bend;
    const curveY = dy / 2 + Math.cos(angle) * bend;

    return {
      path: `M${x.toFixed(1)},${y.toFixed(1)}q${curveX.toFixed(1)},${curveY.toFixed(1)} ${dx.toFixed(1)},${dy.toFixed(1)}`,
      strokeWidth: between(0.4, random() < 0.9 ? 1 : 1.8),
      opacity: between(0.15, 0.45),
    };
  });
};
