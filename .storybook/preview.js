import '../src/styles/fonts.css';
import '../src/styles/tokens.css';

/** @type {import('@storybook/react-vite').Preview} */
const preview = {
  parameters: {
    backgrounds: {
      options: {
        // Follows the selected theme
        dark: { name: 'Dark', value: 'var(--fr-theme-black)' },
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
  globalTypes: {
    theme: {
      description: 'Color theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'steel', title: 'Steel' },
          { value: 'amber', title: 'Amber' },
          { value: 'matrix', title: 'Matrix' },
          { value: 'nostromo', title: 'Nostromo' },
          { value: 'nixie', title: 'Nixie' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: 'dark' },
    theme: 'steel',
  },
  decorators: [
    (Story, { globals }) => {
      document.documentElement.dataset.frTheme = globals.theme;
      return Story();
    },
  ],
};

export default preview;
