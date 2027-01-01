import { useContext } from 'react';
import { SoundContext } from './SoundContext';

const playNothing = () => {};

/**
 * Returns a function that plays one of the library's sounds by name, such as `playSound('click')`. It
 * follows the volume and settings of the closest `SoundProvider`, and does nothing without one.
 *
 * @param {boolean} [enabled] Set to false to play nothing, such as from a component's own `sound` prop
 * @returns {(name: 'click' | 'hover' | 'slide' | 'turn' | 'ping' | 'progress' | 'complete' | 'line') => void}
 */
export const useSound = (enabled = true) => {
  const playSound = useContext(SoundContext);
  return enabled ? playSound : playNothing;
};
