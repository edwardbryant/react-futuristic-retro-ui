import { expect, test } from 'vitest';
import { getFraction, getWholePart } from './progress';

test.each([
  ['part of the way', 30, 120, 0.25],
  ['past the end', 150, 100, 1],
  ['below zero', -5, 100, 0],
  ['a max of zero', 5, 0, 0],
  ['not a number', NaN, 100, 0],
  ['no value', undefined, 100, 0],
])('getFraction: %s', (_, value, max, expected) => {
  expect(getFraction(value, max)).toBe(expected);
});

test('getWholePart rounds down, so nothing looks complete early', () => {
  expect(getWholePart(0.999, 100)).toBe(99);
  expect(getWholePart(1, 100)).toBe(100);
});

test('getWholePart allows for the way computers store decimals', () => {
  // 0.29 * 100 is 28.999999999999996
  expect(getWholePart(0.29, 100)).toBe(29);
});
