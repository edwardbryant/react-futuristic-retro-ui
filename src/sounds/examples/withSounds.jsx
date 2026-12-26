import SoundProvider from '../SoundProvider';

/*
 * Wraps a story in a SoundProvider with these props. Stories use this because importing
 * SoundProvider would add it to the imports in all of their code examples.
 */
export const withSounds = (props) => (Story) => (
  <SoundProvider {...props}>
    <Story />
  </SoundProvider>
);
