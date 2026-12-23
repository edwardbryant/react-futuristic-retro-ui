import { createContext } from 'react';

/* Components call this to play a sound. It does nothing unless the app adds a SoundProvider. */
export const SoundContext = createContext(() => {});
