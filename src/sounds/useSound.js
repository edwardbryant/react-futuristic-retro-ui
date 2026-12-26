import { useContext } from 'react';
import { SoundContext } from './SoundContext';

const playNothing = () => {};

/**
 * Returns the function that plays a sound by name, or one that does nothing when turned off.
 *
 * @param {boolean} enabled The component's `sound` prop
 */
export const useSound = (enabled) => {
  const playSound = useContext(SoundContext);
  return enabled ? playSound : playNothing;
};
