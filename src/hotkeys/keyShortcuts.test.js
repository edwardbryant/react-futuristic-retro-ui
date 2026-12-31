import { expect, test } from 'vitest';
import { toKeyShortcuts } from './keyShortcuts';

test.each([
  ['F2', 'F2'],
  ['esc', 'Escape'],
  ['CTRL+DEL', 'Control+Delete'],
  ['CTRL + S', 'Control+S'],
  ['CMD+SHIFT+↑', 'Meta+Shift+ArrowUp'],
  ['+', 'Plus'],
  ['CTRL++', 'Control+Plus'],
])('%s becomes %s', (hotkey, expected) => {
  expect(toKeyShortcuts(hotkey)).toBe(expected);
});
