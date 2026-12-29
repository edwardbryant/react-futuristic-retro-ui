import { useRef } from 'react';

/**
 * Remembers the commands entered, so the up and down arrow keys can bring them back, as in a real
 * terminal. Going down past the newest one brings back whatever was being typed.
 */
export const useCommandHistory = () => {
  const commandsRef = useRef([]);
  // Which command is showing. The number of commands means none, and that a new one is being typed.
  const positionRef = useRef(0);
  const draftRef = useRef('');

  const addCommand = (command) => {
    const commands = commandsRef.current;
    if (commands.at(-1) !== command) commands.push(command);
    positionRef.current = commands.length;
  };

  const handleKeyDown = (event) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    // The arrows also select text with Shift, and choose a word in some languages' keyboards
    if (!step || event.shiftKey || event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.nativeEvent.isComposing) return;
    event.preventDefault();

    const commands = commandsRef.current;
    const input = event.currentTarget;
    const position = positionRef.current + step;
    if (position < 0 || position > commands.length) return;

    if (positionRef.current === commands.length) draftRef.current = input.value;
    positionRef.current = position;
    input.value = commands[position] ?? draftRef.current;
    input.setSelectionRange(input.value.length, input.value.length);
  };

  return { addCommand, handleKeyDown };
};
