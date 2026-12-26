import { useContext, useEffect, useRef } from 'react';
import { SoundContext } from './SoundContext';

/**
 * Plays a sound each time progress moves forward a step, and another when it's complete.
 * Silent when the component first appears, moves back or changes its number of steps.
 *
 * @param {number} filled Whole steps done so far
 * @param {number} count Steps in total
 * @param {object} [builtIn] Built-in sounds to use instead of the usual ones
 * @param {string} [builtIn.progress]
 * @param {string} [builtIn.complete]
 */
export const useProgressSound = (filled, count, { progress, complete } = {}) => {
  const playSound = useContext(SoundContext);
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
