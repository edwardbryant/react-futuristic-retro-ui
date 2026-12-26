import { useEffect, useRef } from 'react';
import { useSound } from './useSound';

/**
 * Plays a sound each time progress moves forward a step, and another when it's complete.
 * Silent when the component first appears, moves back or changes its number of steps.
 *
 * @param {number} filled Whole steps done so far
 * @param {number} count Steps in total
 * @param {object} options
 * @param {boolean} options.enabled The component's `sound` prop
 * @param {string} [options.progress] Built-in sound to use instead of the usual one
 * @param {string} [options.complete] Built-in sound to use instead of the usual one
 */
export const useProgressSound = (filled, count, { enabled, progress, complete }) => {
  const playSound = useSound(enabled);
  const previousRef = useRef({ filled, count });

  useEffect(() => {
    const previous = previousRef.current;
    previousRef.current = { filled, count };
    if (count !== previous.count || filled <= previous.filled) return;
    if (filled === count) {
      playSound('complete', complete);
    } else {
      playSound('progress', progress);
    }
  }, [filled, count, progress, complete, playSound]);
};
