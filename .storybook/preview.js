import '../src/styles/tokens.css';

/** @type {import('@storybook/react-vite').Preview} */
const preview = {
  parameters: {
    backgrounds: {
      options: {
        // Matches --fr-color-bg in src/styles/tokens.css
        dark: { name: 'Dark', value: '#0b0f1a' },
        light: { name: 'Light', value: '#ffffff' },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: 'dark' },
  },
};

export default preview;
