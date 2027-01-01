import { expect, test } from 'vitest';
import { getAge, getBrightness, getPosition } from './drawRadar';

test.each([
  ['the top', { angle: 0, distance: 1 }, 0, -1],
  ['the right', { angle: 90, distance: 0.5 }, 0.5, 0],
  ['the bottom', { angle: 180, distance: 1 }, 0, 1],
  ['the left', { angle: -90, distance: 1 }, -1, 0],
  ['the edge, if it is past it', { angle: 90, distance: 3 }, 1, 0],
  ['the center, if something is missing', {}, 0, 0],
])('puts a blip at %s', (_, blip, x, y) => {
  const position = getPosition(blip);
  expect(position.x).toBeCloseTo(x);
  expect(position.y).toBeCloseTo(y);
});

test.each([
  ['clockwise, just passed', 90, 0.25, 1, 0],
  ['clockwise, a quarter turn ago', 90, 0.5, 1, 0.25],
  ['clockwise, about to pass again', 90, 1, 1, 0.75],
  ['after many turns', 90, 12.5, 1, 0.25],
  ['the other way, a quarter turn ago', 90, 0, -1, 0.25],
  ['the other way, after many turns', 90, -12, -1, 0.25],
])('knows how long ago it passed a blip: %s', (_, angle, sweep, direction, age) => {
  expect(getAge(angle, sweep, direction)).toBeCloseTo(age);
});

test('a blip fades, but never completely', () => {
  expect(getBrightness(0)).toBe(1);
  expect(getBrightness(0.5)).toBeLessThan(0.5);
  expect(getBrightness(1)).toBeGreaterThan(0.1);
});
