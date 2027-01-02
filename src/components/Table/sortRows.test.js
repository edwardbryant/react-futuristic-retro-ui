import { expect, test } from 'vitest';
import { getNextSort, sortRows } from './sortRows';

const sort = (values, direction, column) =>
  sortRows(values.map((value) => ({ row: { value } })), { key: 'value', ...column }, direction)
    .map(({ row }) => row.value);

test.each([
  ['numbers by size', [10, 9, -1], [-1, 9, 10]],
  ['text by letter, whatever its capitals', ['beta', 'Alpha', 'Gamma'], ['Alpha', 'beta', 'Gamma']],
  ['numbers inside text by size', ['Deck 10', 'Deck 2'], ['Deck 2', 'Deck 10']],
  ['dates by time', [new Date(2000), new Date(1000)], [new Date(1000), new Date(2000)]],
])('sorts %s', (_, values, expected) => {
  expect(sort(values, 'ascending')).toEqual(expected);
  expect(sort(values, 'descending')).toEqual([...expected].reverse());
});

test('empty values go last in both directions, but zero isn\'t empty', () => {
  expect(sort([null, 2, '', 0, undefined], 'ascending').slice(0, 2)).toEqual([0, 2]);
  expect(sort([null, 2, '', 0, undefined], 'descending').slice(0, 2)).toEqual([2, 0]);
});

test('a column can compare rows its own way', () => {
  const order = ['low', 'medium', 'high'];
  const compare = (a, b) => order.indexOf(a.value) - order.indexOf(b.value);
  expect(sort(['high', 'low', 'medium'], 'ascending', { compare })).toEqual(['low', 'medium', 'high']);
  expect(sort(['high', 'low', 'medium'], 'descending', { compare })).toEqual(['high', 'medium', 'low']);
});

test('doesn\'t change the array it\'s given', () => {
  const entries = [{ row: { value: 2 } }, { row: { value: 1 } }];
  sortRows(entries, { key: 'value' }, 'ascending');
  expect(entries[0].row.value).toBe(2);
});

test('getNextSort goes up, down, then back to the start, and starts again for another column', () => {
  const up = getNextSort(undefined, 'age');
  const down = getNextSort(up, 'age');
  expect([up.direction, down.direction, getNextSort(down, 'age')]).toEqual(['ascending', 'descending', undefined]);
  expect(getNextSort(down, 'name')).toEqual({ key: 'name', direction: 'ascending' });
});
