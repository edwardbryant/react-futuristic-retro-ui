import { useCallback, useEffect, useRef } from 'react';
import { SoundContext } from './SoundContext';
import { playTone } from './tones';

/* Shortest time between two hover sounds, so sweeping across buttons isn't noisy */
const HOVER_GAP_MS = 60;

/**
 * Turns on sounds for the components inside it.
 *
 * @param {object} props
 * @param {number} [props.volume] From 0 (silent) to 1 (loudest)
 * @param {boolean} [props.muted] Turns all sounds off
 * @param {import('react').ReactNode} [props.children]
 */
const SoundProvider = ({
  volume = 0.3,
  muted = false,
  children,
}) => {
  const audioRef = useRef(null);
  const lastHoverRef = useRef(-Infinity);

  useEffect(() => () => {
    audioRef.current?.close();
    audioRef.current = null;
  }, []);

  const play = useCallback((name) => {
    if (muted || volume <= 0 || !window.AudioContext) return;

    // Browsers block audio until the user has clicked or pressed a key on the page
    if (navigator.userActivation?.hasBeenActive === false) return;

    if (name === 'hover') {
      const now = performance.now();
      if (now - lastHoverRef.current < HOVER_GAP_MS) return;
      lastHoverRef.current = now;
    }

    audioRef.current ??= new AudioContext();
    if (audioRef.current.state === 'suspended') {
      audioRef.current.resume().catch(() => {});
    }
    playTone(audioRef.current, name, Math.min(volume, 1));
  }, [muted, volume]);

  return (
    <SoundContext.Provider value={play}>
      {children}
    </SoundContext.Provider>
  );
};

export default SoundProvider;
