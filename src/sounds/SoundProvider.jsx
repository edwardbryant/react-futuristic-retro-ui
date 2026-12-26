import { useCallback, useEffect, useRef } from 'react';
import { SoundContext } from './SoundContext';
import { playTone } from './tones';

/* Shortest time between two hover sounds, so sweeping across buttons isn't noisy */
const HOVER_GAP_MS = 60;

const loadFile = (url) => {
  if (!url) return undefined;
  const file = new Audio(url);
  file.preload = 'auto';
  return file;
};

/**
 * Turns on sounds for the components inside it.
 *
 * @param {object} props
 * @param {number} [props.volume] From 0 (silent) to 1 (loudest)
 * @param {boolean} [props.muted] Turns all sounds off
 * @param {{ click?: string | null, hover?: string | null }} [props.sounds] URLs of audio files to play instead of the built-in sounds. null turns that sound off
 * @param {import('react').ReactNode} [props.children]
 */
const SoundProvider = ({
  volume = 0.3,
  muted = false,
  sounds = {},
  children,
}) => {
  const { click, hover } = sounds;
  const audioRef = useRef(null);
  const lastHoverRef = useRef(-Infinity);
  const filesRef = useRef({});

  useEffect(() => () => {
    audioRef.current?.close();
    audioRef.current = null;
  }, []);

  // Loads the files early, so the first click isn't delayed
  useEffect(() => {
    const files = { click: loadFile(click), hover: loadFile(hover) };
    filesRef.current = files;
    return () => Object.values(files).forEach((file) => file?.pause());
  }, [click, hover]);

  const play = useCallback((name) => {
    const isOff = { click, hover }[name] === null;
    if (muted || volume <= 0 || isOff) return;

    // Browsers block audio until the user has clicked or pressed a key on the page
    if (navigator.userActivation?.hasBeenActive === false) return;

    if (name === 'hover') {
      const now = performance.now();
      if (now - lastHoverRef.current < HOVER_GAP_MS) return;
      lastHoverRef.current = now;
    }

    const file = filesRef.current[name];
    if (file) {
      file.currentTime = 0;
      file.volume = Math.min(volume, 1);
      file.play().catch(() => {});
      return;
    }

    if (!window.AudioContext) return;
    audioRef.current ??= new AudioContext();
    if (audioRef.current.state === 'suspended') {
      audioRef.current.resume().catch(() => {});
    }
    playTone(audioRef.current, name, Math.min(volume, 1));
  }, [muted, volume, click, hover]);

  return (
    <SoundContext.Provider value={play}>
      {children}
    </SoundContext.Provider>
  );
};

export default SoundProvider;
