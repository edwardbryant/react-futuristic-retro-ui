import { expect, test, vi } from 'vitest';
import { renderForTest } from '../helpers/renderForTest';
import { useHotkey } from './useHotkey';

const Hotkey = ({ hotkey, onPress, enabled }) => {
  useHotkey(hotkey, onPress, { enabled });
  return <input />;
};

/* Presses a key, and returns the event to see whether the browser's own action was stopped */
const press = (init, target = document.body) => {
  const event = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init });
  target.dispatchEvent(event);
  return event;
};

const setUp = (hotkey, enabled) => {
  const onPress = vi.fn();
  const render = renderForTest(<Hotkey hotkey={hotkey} onPress={onPress} enabled={enabled} />);
  return { onPress, render };
};

test.each([
  ['F2', { key: 'F2' }],
  ['ESC', { key: 'Escape' }],
  ['SPACE', { key: ' ' }],
  ['K', { key: 'k' }],
  ['CTRL+S', { key: 's', ctrlKey: true }],
  ['CMD+SHIFT+P', { key: 'P', metaKey: true, shiftKey: true, code: 'KeyP' }],
  // These change the character that's typed
  ['SHIFT+1', { key: '!', shiftKey: true, code: 'Digit1' }],
  ['OPT+S', { key: 'ß', altKey: true, code: 'KeyS' }],
  // Needs Shift to type on many keyboards
  ['?', { key: '?', shiftKey: true, code: 'Slash' }],
  ['CTRL++', { key: '+', ctrlKey: true, shiftKey: true, code: 'Equal' }],
])('%s runs the handler, and stops the browser\'s own action', (hotkey, init) => {
  const { onPress } = setUp(hotkey);
  const event = press(init);
  expect(onPress).toHaveBeenCalledExactlyOnceWith(event);
  expect(event.defaultPrevented).toBe(true);
});

test.each([
  ['another key', 'S', { key: 'a' }],
  ['a missing modifier', 'CTRL+S', { key: 's' }],
  ['an extra modifier', 'S', { key: 's', ctrlKey: true }],
  ['Shift with a letter', 'S', { key: 'S', shiftKey: true, code: 'KeyS' }],
  ['a modifier alone', 'CTRL', { key: 'Control', ctrlKey: true }],
  ['choosing a word in some languages\' keyboards', 'S', { key: 's', isComposing: true }],
  ['autofill, which has no key', 'S', { key: '' }],
])('ignores %s', (_, hotkey, init) => {
  const { onPress } = setUp(hotkey);
  expect(press(init).defaultPrevented).toBe(false);
  expect(onPress).not.toHaveBeenCalled();
});

test('ignores a key that something else has used', () => {
  const { onPress } = setUp('S');
  const stop = (event) => event.preventDefault();
  document.body.addEventListener('keydown', stop);
  press({ key: 's' });
  document.body.removeEventListener('keydown', stop);
  expect(onPress).not.toHaveBeenCalled();
});

test('runs once while a key is held down, but keeps stopping the browser\'s own action', () => {
  const { onPress } = setUp('F2');
  press({ key: 'F2' });
  expect(press({ key: 'F2', repeat: true }).defaultPrevented).toBe(true);
  expect(onPress).toHaveBeenCalledOnce();
});

test.each([
  ['K', { key: 'k' }, 0],
  ['OPT+S', { key: 'ß', altKey: true, code: 'KeyS' }, 0],
  ['ESC', { key: 'Escape' }, 1],
  ['F2', { key: 'F2' }, 1],
  ['CTRL+S', { key: 's', ctrlKey: true }, 1],
])('while typing in a field, %s runs the right number of times', (hotkey, init, times) => {
  const { onPress } = setUp(hotkey);
  press(init, document.querySelector('input'));
  expect(onPress).toHaveBeenCalledTimes(times);
});

test('listens only while enabled, and until it\'s removed', () => {
  const { onPress, render } = setUp('S', false);
  press({ key: 's' });
  expect(onPress).not.toHaveBeenCalled();

  render(<Hotkey hotkey="S" onPress={onPress} />);
  press({ key: 's' });
  expect(onPress).toHaveBeenCalledOnce();

  render(null);
  press({ key: 's' });
  expect(onPress).toHaveBeenCalledOnce();
});

test('uses the latest handler and hotkey', () => {
  const { onPress, render } = setUp('S');
  const onNext = vi.fn();
  render(<Hotkey hotkey="D" onPress={onNext} />);
  press({ key: 's' });
  press({ key: 'd' });
  expect(onPress).not.toHaveBeenCalled();
  expect(onNext).toHaveBeenCalledOnce();
});
