import { expect, test } from 'vitest';
import { isPast } from './thresholds';

test('warns only on the side asked for, and not at the threshold itself', () => {
  const above = { value: 50, warn: 'above' };
  expect([49, 50, 51].map((reading) => isPast(reading, above))).toEqual([false, false, true]);

  const below = { value: 50, warn: 'below' };
  expect([49, 50, 51].map((reading) => isPast(reading, below))).toEqual([true, false, false]);
});

test('never warns without a side, or without a reading', () => {
  expect(isPast(99, { value: 50 })).toBe(false);
  expect(isPast(undefined, { value: 50, warn: 'above' })).toBe(false);
  expect(isPast(undefined, { value: 50, warn: 'below' })).toBe(false);
});
