import { expect, test } from 'vitest';
import { drawText, getText } from './segments';

test.each([
  ['fills empty digits with blanks', [42, 4, false], '  42'],
  ['or with zeros', [42, 4, true], '0042'],
  ['keeps the minus sign first', [-5, 4, true], '-005'],
  ['never cuts off a longer number', [12345, 3, true], '12345'],
  ["doesn't count dots and colons as digits", ['9:05', 4, true], '09:05'],
  ['shows 0', [0, 1, false], '0'],
  ['stays blank with no value', [undefined, 3, true], '   '],
  ['copes with digits that are not a number', [7, NaN, false], '7'],
])('%s', (_, args, text) => {
  expect(getText(...args)).toBe(text);
});

const count = (path) => path.split('M').length - 1;

test.each([
  ['0', 6], ['1', 2], ['2', 5], ['3', 5], ['4', 4], ['5', 5], ['6', 6], ['7', 3], ['8', 7], ['9', 6], ['-', 1], [' ', 0], ['X', 0],
])('%s lights %i of the 7 segments', (character, lit) => {
  const drawing = drawText(character);
  expect(count(drawing.lit)).toBe(lit);
  expect(count(drawing.unlit)).toBe(7 - lit);
});

test('is as wide for any digit, so the box stays the same size', () => {
  expect(drawText('1111').width).toBe(drawText('8888').width);
  expect(drawText('    ').width).toBe(drawText('8888').width);
});
