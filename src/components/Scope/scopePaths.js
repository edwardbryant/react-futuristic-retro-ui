/*
 * Builds the trace as SVG path data, on a 100 by 100 grid that stretches to fill the component.
 * Amounts run from -1 (bottom) to 1 (top), and stop a little short of the edges.
 */
const HEIGHT = 45;

export const FLAT_PATH = 'M0 50H100';

const toPath = (points) =>
  points.map(([x, y], index) => `${index ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join('');

const toY = (amount) => 50 - Math.max(-1, Math.min(1, amount)) * HEIGHT;

/* GRID */

const GRID_COLUMNS = 10;

/* Rows split the range into quarters, so on a scale of 0 to 100 they're at 0, 25, 50, 75 and 100 */
export const GRID_PATH = [
  ...[-1, -0.5, 0, 0.5, 1].map((amount) => `M0 ${toY(amount)}H100`),
  ...Array.from(
    { length: GRID_COLUMNS + 1 },
    (_, index) => `M${(index / GRID_COLUMNS) * 100} ${toY(1)}V${toY(-1)}`,
  ),
].join('');

/* VOICE */

const VOICE_STEPS = 96;

/* Added together: how many times each fits across, how fast it drifts and its share of the height */
const WAVES = [
  { cycles: 3, speed: 2.1, height: 0.45 },
  { cycles: 7, speed: -3.4, height: 0.3 },
  { cycles: 13, speed: 5.3, height: 0.18 },
];

/* How loud the made-up voice is, rising and falling like speech */
export const getSpeechLevel = (seconds) =>
  0.3 + 0.7 * Math.abs(Math.sin(seconds * 1.3) * Math.sin(seconds * 0.7 + 1));

export const getVoicePath = (seconds, level) => {
  if (level === 0) return FLAT_PATH;

  return toPath(
    Array.from({ length: VOICE_STEPS + 1 }, (_, index) => {
      const x = index / VOICE_STEPS;
      const wave = WAVES.reduce(
        (sum, { cycles, speed, height }) =>
          sum + height * Math.sin(x * cycles * Math.PI * 2 + seconds * speed),
        0,
      );
      // Tapers off at both ends
      return [x * 100, toY(wave * Math.sin(x * Math.PI) * level)];
    }),
  );
};

/* The made-up voice and live sound go from the bottom to the top, with silence in the middle */
export const WAVE_RANGE = { low: -1, high: 1 };

/* VALUES */

/* The lowest and highest values shown. Without a set min or max, everything fits, thresholds too. */
export const getRange = (values, thresholds, min, max) => {
  const known = [...values, ...thresholds].filter(Number.isFinite);
  return {
    low: min ?? known.reduce((a, b) => Math.min(a, b), Infinity),
    high: max ?? known.reduce((a, b) => Math.max(a, b), -Infinity),
  };
};

const getValueY = (value, { low, high }) =>
  high > low ? toY(((value - low) / (high - low)) * 2 - 1) : 50;

/* Undefined when it's outside the range, as a line at the edge would be in the wrong place */
export const getThresholdY = (value, range) =>
  value >= range.low && value <= range.high ? getValueY(value, range) : undefined;

export const getValuesPath = (values, range) => {
  if (!values.some(Number.isFinite)) return '';
  const getY = (value) => getValueY(value, range);

  if (values.length === 1) return `M0 ${getY(values[0]).toFixed(2)}H100`;

  // A missing reading leaves a gap, so the line starts again after it
  const parts = [[]];
  values.forEach((value, index) => {
    if (Number.isFinite(value)) parts.at(-1).push([(index / (values.length - 1)) * 100, getY(value)]);
    else parts.push([]);
  });
  // A reading with gaps on both sides gets a line with no length, which shows as a dot
  return parts.map((points) => toPath(points) + (points.length === 1 ? 'h0' : '')).join('');
};

/* SOUND */

const SOUND_STEPS = 256;

export const getSoundPath = (samples) => {
  const length = Math.floor(samples.length / 2);

  // Starts where the wave first rises through the middle, so a steady tone holds still
  let start = 0;
  for (let i = 1; i < length; i += 1) {
    if (samples[i - 1] < 0 && samples[i] >= 0) {
      start = i;
      break;
    }
  }

  const steps = Math.min(SOUND_STEPS, length - 1);
  return toPath(
    Array.from({ length: steps + 1 }, (_, index) => [
      (index / steps) * 100,
      toY(samples[start + Math.round((index / steps) * (length - 1))]),
    ]),
  );
};
