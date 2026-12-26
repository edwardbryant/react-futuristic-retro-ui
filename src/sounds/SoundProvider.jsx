import { useCallback, useEffect, useMemo, useRef } from 'react';
import { SoundContext } from './SoundContext';
import { playTone } from './tones';

/* Shortest time between two of the same sound, so sweeping across buttons or fast progress isn't noisy */
const MIN_GAP_MS = { hover: 60, progress: 60 };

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
 * @param {{ click?: string | null, hover?: string | null, progress?: string | null, complete?: string | null }} [props.sounds] URLs of audio files to play instead of the built-in sounds. null turns that sound off
 * @param {import('react').ReactNode} [props.children]
 */
const SoundProvider = ({
  volume = 0.3,
  muted = false,
  sounds = {},
  children,
}) => {
  const { click, hover, progress, complete } = sounds;
  const urls = useMemo(
    () => ({ click, hover, progress, complete }),
    [click, hover, progress, complete],
  );
  const audioRef = useRef(null);
  const lastPlayedRef = useRef({});
  const filesRef = useRef({});

  useEffect(() => () => {
    audioRef.current?.close();
    audioRef.current = null;
  }, []);

  // Loads the files early, so the first sound isn't delayed
  useEffect(() => {
    const files = Object.fromEntries(
      Object.entries(urls).map(([name, url]) => [name, loadFile(url)]),
    );
    filesRef.current = files;
    return () => Object.values(files).forEach((file) => file?.pause());
  }, [urls]);

  const play = useCallback((name) => {
    if (muted || volume <= 0 || urls[name] === null) return;

    // Browsers block audio until the user has clicked or pressed a key on the page
    if (navigator.userActivation?.hasBeenActive === false) return;

    const now = performance.now();
    if (now - lastPlayedRef.current[name] < MIN_GAP_MS[name]) return;
    lastPlayedRef.current[name] = now;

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
  }, [muted, volume, urls]);

  return (
    <SoundContext.Provider value={play}>
      {children}
    </SoundContext.Provider>
  );
};

export default SoundProvider;
