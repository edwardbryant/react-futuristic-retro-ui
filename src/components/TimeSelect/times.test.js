import { expect, test } from 'vitest';
import { getTimeOptions, readTime, toOptionValue } from './times';

const getOptions = (props) =>
  getTimeOptions({ step: 60, start: '07:00', exclude: [], showExcluded: false, hourFormat: 12, ...props });
const getValues = (props) => getOptions(props).map(({ value }) => value);

test.each([
  [1, 1440, '06:59'],
  [15, 96, '06:45'],
  [60, 24, '06:00'],
  [45, 32, '06:15'],
])('every %i minutes, a whole day has %i times and ends at %s', (step, count, last) => {
  const values = getValues({ step });
  expect(values).toHaveLength(count);
  expect(new Set(values).size).toBe(count);
  expect([values[0], values.at(-1)]).toEqual(['07:00', last]);
});

test('labels are in 12 or 24 hour time', () => {
  const props = { start: '00:00', end: '23:00', step: 60 * 6 };
  expect(getOptions(props).map(({ label }) => label)).toEqual(['12:00 am', '6:00 am', '12:00 pm', '6:00 pm']);
  expect(getOptions({ ...props, hourFormat: 24 }).map(({ label }) => label)).toEqual(['00:00', '06:00', '12:00', '18:00']);
});

test.each([
  ['includes the end', { start: '09:00', end: '11:00' }, ['09:00', '10:00', '11:00']],
  ['stops before an end between steps', { start: '09:00', end: '10:30' }, ['09:00', '10:00']],
  ['goes past midnight', { start: '22:00', end: '01:00' }, ['22:00', '23:00', '00:00', '01:00']],
  ['has one time if it starts and ends together', { start: '09:00', end: '09:00' }, ['09:00']],
])('%s', (_, props, expected) => {
  expect(getValues(props)).toEqual(expected);
});

test.each([
  ['single times', ['10:00', '9:00'], ['08:00', '11:00', '12:00']],
  ['a range, but not the time it ends', [{ from: '09:00', to: '11:00' }], ['08:00', '11:00', '12:00']],
  ['a range past midnight', [{ from: '11:00', to: '09:00' }], ['09:00', '10:00']],
  ['a range up to midnight', [{ from: '10:00', to: '24:00' }], ['08:00', '09:00']],
  ['nothing for a time it can\'t read', ['noon', { from: 'noon', to: '11:00' }], ['08:00', '09:00', '10:00', '11:00', '12:00']],
])('excludes %s', (_, exclude, expected) => {
  expect(getValues({ start: '08:00', end: '12:00', exclude })).toEqual(expected);
});

test('excluded times can be shown, but not chosen', () => {
  const options = getOptions({ start: '09:00', end: '10:00', exclude: ['09:00'], showExcluded: true });
  expect(options.map(({ disabled }) => disabled)).toEqual([true, false]);
});

test.each([0, -5, NaN, undefined])('a step of %s still ends', (step) => {
  expect(getValues({ step }).length).toBeLessThanOrEqual(1440);
});

test('reads times however they\'re written, and leaves anything else alone', () => {
  expect(['07:30', '7:30', '24:00', '25:00', '', undefined].map(readTime)).toEqual([450, 450, 0, undefined, undefined, undefined]);
  expect(['7:30', '', undefined].map(toOptionValue)).toEqual(['07:30', '', undefined]);
});
