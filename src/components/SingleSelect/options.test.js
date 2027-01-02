import { expect, test } from 'vitest';
import { findNext, findTyped, readOptions } from './options';

const options = readOptions([
  'Mercury',
  { value: 'venus', disabled: true },
  { value: 3, label: 'Earth' },
  'Mars',
  { value: 'pluto', label: 'Pluto', disabled: true },
]);

test('reads options written as text, numbers or objects', () => {
  expect(options.slice(0, 3)).toEqual([
    { value: 'Mercury', label: 'Mercury', disabled: false },
    { value: 'venus', label: 'venus', disabled: true },
    { value: '3', label: 'Earth', disabled: false },
  ]);
});

test.each([
  ['skips a disabled option', 0, 1, 2],
  ['goes back past one', 2, -1, 0],
  ['stays at the last one it can choose', 3, 1, 3],
  ['stays at the first', 0, -1, 0],
  ['starts at the first', -1, 1, 0],
  ['or from the end', 5, -1, 3],
])('%s', (_, from, step, index) => {
  expect(findNext(options, from, step)).toBe(index);
});

test.each([
  ['m', -1, 0],
  ['m', 0, 3],
  ['mm', 3, 0],
  ['ma', 0, 3],
  ['EA', 0, 2],
  ['v', 0, 0],
  ['x', 2, 2],
])('typing %s from option %i goes to option %i', (typed, from, index) => {
  expect(findTyped(options, typed, from)).toBe(index);
});

test('typing the same character twice goes to an option that starts with both', () => {
  const times = readOptions(['1:00', '10:00', '11:00', '12:00']);
  expect(findTyped(times, '1', -1)).toBe(0);
  expect(findTyped(times, '11', 0)).toBe(2);
  expect(findTyped(times, '11:', 2)).toBe(2);
});
