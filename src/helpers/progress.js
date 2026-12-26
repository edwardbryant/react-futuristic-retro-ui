/* Progress as a fraction from 0 to 1, whatever numbers it's given */
export const getFraction = (value, max) =>
  max > 0 ? Math.min(Math.max(value / max, 0), 1) || 0 : 0;

/* Rounds down, so nothing looks complete early. The tiny extra stops 0.29 * 100 becoming 28. */
export const getWholePart = (fraction, total) => Math.floor(fraction * total + 1e-9);
