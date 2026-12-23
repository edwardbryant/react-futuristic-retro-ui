import { useEffect, useRef } from 'react';
import { toKeyShortcuts } from './keyShortcuts';

const modifiers = ['Control', 'Shift', 'Alt', 'Meta'];

/* Named keys whose event.key value differs from the name used in hotkeys */
const eventKeys = { Space: ' ', Plus: '+' };

const matches = (event, hotkey) => {
  const parts = toKeyShortcuts(hotkey).split('+');
  const name = parts.find((part) => !modifiers.includes(part));
  if (!name) return false;

  // Symbols such as ? and + often need Shift to type, so Shift is ignored for them
  const key = (eventKeys[name] ?? name).toLowerCase();
  const isSymbol = /^[^\p{L}\p{N}\s]$/u.test(key);
  const modifiersMatch = modifiers.every((modifier) =>
    (modifier === 'Shift' && isSymbol && !parts.includes('Shift'))
    || event.getModifierState(modifier) === parts.includes(modifier));
  if (!modifiersMatch) return false;

  // Shift and Alt can change the character typed (Shift+1 gives !), so check the physical key too
  const code = event.shiftKey || event.altKey ? event.code.replace(/^(Key|Digit)/, '').toLowerCase() : null;
  return event.key.toLowerCase() === key || code === key;
};

const isTyping = ({ target }) =>
  target instanceof Element
  && (target.isContentEditable || target.matches('input, textarea, select'));

/* Keys that don't type or edit text, so they still work while a field has focus */
const worksWhileTyping = (event) =>
  event.key === 'Escape' || /^F\d+$/.test(event.key) || event.ctrlKey || event.metaKey;

/**
 * Runs a function when a key is pressed anywhere on the page, and stops the browser's own action for it.
 *
 * Ignores held-down repeats. While someone is typing in a field, only Escape, F keys and
 * Control or Command combinations work.
 *
 * @param {string} hotkey Same format as Button's hotkey prop, such as 'F2', 'ESC' or 'CTRL+S'
 * @param {(event: KeyboardEvent) => void} handler
 * @param {object} [options]
 * @param {boolean} [options.enabled] Set to false to stop listening, such as while loading
 */
export const useHotkey = (hotkey, handler, { enabled = true } = {}) => {
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  });

  useEffect(() => {
    if (!enabled || !hotkey) return undefined;

    const handleKeyDown = (event) => {
      // Autofill can send keydown events without a key
      if (!event.key || event.defaultPrevented || event.isComposing) return;
      if (!matches(event, hotkey)) return;
      if (isTyping(event) && !worksWhileTyping(event)) return;

      event.preventDefault();
      if (!event.repeat) handlerRef.current(event);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [hotkey, enabled]);
};
