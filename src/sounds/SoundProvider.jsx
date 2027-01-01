import { useCallback, useEffect, useMemo, useRef } from 'react';
import { SoundContext } from './SoundContext';
import tickSound from './files/tick.wav';
import { playTone } from './tones';

/*
 * Shortest time between two of the same sound, so sweeping across buttons, fast progress or
 * several progress bars finishing together isn't noisy
 */
const MIN_GAP_MS = { hover: 60, slide: 45, turn: 20, ping: 250, progress: 60, complete: 60, line: 60 };

/* These play at this share of the volume, as they repeat a lot. Other sounds play at all of it. */
const VOLUME_SHARE = { slide: 0.75, turn: 0.75, ping: 0.75, progress: 0.75, complete: 0.75 };

/* Built-in sounds that are audio files. The rest are in tones.js. */
const BUILT_IN_FILES = { tick: tickSound };

const loadFile = (url) => {
  if (!url) return undefined;
  const file = new Audio(url);
  file.preload = 'auto';
  return file;
};

const loadFiles = (urls) =>
  Object.fromEntries(Object.entries(urls).map(([name, url]) => [name, loadFile(url)]));

const pauseFiles = (files) => Object.values(files).forEach((file) => file?.pause());

/**
 * Turns on sounds for the components inside it.
 *
 * @param {object} props
 * @param {number} [props.volume] From 0 (silent) to 1 (loudest)
 * @param {boolean} [props.muted] Turns all sounds off
 * @param {{ click?: string | null, hover?: string | null, slide?: string | null, turn?: string | null, ping?: string | null, progress?: string | null, complete?: string | null, line?: string | null }} [props.sounds] URLs of audio files to play instead of the built-in sounds. null turns that sound off
 * @param {import('react').ReactNode} [props.children]
 */
const SoundProvider = ({
  volume = 0.3,
  muted = false,
  sounds = {},
  children,
}) => {
  const { click, hover, slide, turn, ping, progress, complete, line } = sounds;
  const urls = useMemo(
    () => ({ click, hover, slide, turn, ping, progress, complete, line }),
    [click, hover, slide, turn, ping, progress, complete, line],
  );
  const audioRef = useRef(null);
  const lastPlayedRef = useRef({});
  const filesRef = useRef({});
  const builtInFilesRef = useRef({});

  useEffect(() => () => {
    audioRef.current?.close();
    audioRef.current = null;
  }, []);

  // Loads the files early, so the first sound isn't delayed
  useEffect(() => {
    const files = loadFiles(urls);
    filesRef.current = files;
    return () => pauseFiles(files);
  }, [urls]);

  useEffect(() => {
    const files = loadFiles(BUILT_IN_FILES);
    builtInFilesRef.current = files;
    return () => pauseFiles(files);
  }, []);

  // builtIn is the built-in sound to use if the app hasn't set its own, when it isn't the usual one
  const play = useCallback((name, builtIn = name) => {
    if (muted || volume <= 0 || urls[name] === null) return;

    // Browsers block audio until the user has clicked or pressed a key on the page
    if (navigator.userActivation?.hasBeenActive === false) return;

    const now = performance.now();
    if (now - lastPlayedRef.current[name] < MIN_GAP_MS[name]) return;
    lastPlayedRef.current[name] = now;

    const level = Math.min(volume, 1) * (VOLUME_SHARE[name] ?? 1);
    const file = filesRef.current[name] ?? builtInFilesRef.current[builtIn];
    if (file) {
      file.currentTime = 0;
      file.volume = level;
      file.play().catch(() => {});
      return;
    }

    if (!window.AudioContext) return;
    audioRef.current ??= new AudioContext();
    if (audioRef.current.state === 'suspended') {
      audioRef.current.resume().catch(() => {});
    }
    playTone(audioRef.current, builtIn, level);
  }, [muted, volume, urls]);

  return (
    <SoundContext.Provider value={play}>
      {children}
    </SoundContext.Provider>
  );
};

export default SoundProvider;
