import { expect, test } from 'vitest';
import { START, changeLines, finishAll, finishLine, typeTo } from './terminalProgress';

const withId = (id) => ({ id, text: `Line ${id}` });

test('starts typing from the first line', () => {
  expect(changeLines(START, ['a', 'b'])).toEqual({ lines: ['a', 'b'], line: 0, char: 0 });
});

test('shows commands straight away, as the user has already typed them', () => {
  const command = { type: 'command', text: 'help' };
  expect(changeLines(START, [command, 'a']).line).toBe(1);

  const lines = ['a', command, command, 'b'];
  expect(finishLine(changeLines(START, lines)).line).toBe(3);
});

test('carries on where it was when lines are added', () => {
  const typing = typeTo(changeLines(START, ['first', 'second']), 3);
  expect(changeLines(typing, ['first', 'second', 'third'])).toMatchObject({ line: 0, char: 3 });

  const done = finishAll(['first', 'second']);
  expect(changeLines(done, ['first', 'second', 'third'])).toMatchObject({ line: 2, char: 0 });
});

test('goes back to the first line that\'s different', () => {
  const done = finishAll(['a', 'b', 'c']);
  expect(changeLines(done, ['a', 'changed', 'c']).line).toBe(1);
  expect(changeLines(done, []).line).toBe(0);
});

test('types a line again if its text changes partway through', () => {
  const typing = typeTo(finishLine(changeLines(START, ['a', 'second'])), 3);
  expect(changeLines(typing, ['a', 'other'])).toMatchObject({ line: 1, char: 0 });
});

test('with ids, removing old lines doesn\'t type the others again', () => {
  const done = finishAll([1, 2, 3].map(withId));
  expect(changeLines(done, [2, 3, 4].map(withId)).line).toBe(2);

  const typing = typeTo(finishLine(finishLine(changeLines(START, [1, 2, 3].map(withId)))), 4);
  expect(changeLines(typing, [2, 3, 4].map(withId))).toMatchObject({ line: 1, char: 4 });
});

test('with ids, starts again if none of the old lines are left', () => {
  const done = finishAll([1, 2].map(withId));
  expect(changeLines(done, [8, 9].map(withId))).toMatchObject({ line: 0, char: 0 });
});
