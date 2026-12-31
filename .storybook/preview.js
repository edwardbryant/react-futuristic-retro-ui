import { createElement } from 'react';
import { SoundProvider } from '../src/sounds';
import '../src/styles/fonts.css';
import '../src/styles/tokens.css';
import DocsPage from './DocsPage';
import { storybookThemes } from './storybookThemes';
import { themes } from './themes';

/** @type {import('@storybook/react-vite').Preview} */
const preview = {
  // Adds a Docs page to every component
  tags: ['autodocs'],
  parameters: {
    // Accessibility problems fail the tests. Set a story to 'todo' to only show them as warnings.
    a11y: { test: 'error' },
    backgrounds: {
      options: {
        // Follows the selected theme
        dark: { name: 'Dark', value: 'var(--fr-theme-black)' },
        light: { name: 'Light', value: '#ffffff' },
      },
    },
    // Always dark, to match the components. DocsPage changes the background to the theme's black.
    docs: { theme: storybookThemes.dark, container: DocsPage },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  globalTypes: {
    sound: {
      description: 'Component sounds',
      toolbar: {
        title: 'Sound',
        icon: 'bell',
        items: [
          { value: 'off', title: 'Sound off' },
          { value: 'on', title: 'Sound on' },
        ],
        dynamicTitle: true,
      },
    },
    theme: {
      description: 'Color theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: themes,
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    sound: 'off',
    backgrounds: { value: 'dark' },
    // The tests also run in the other themes. See vite.config.js.
    theme: import.meta.env.STORYBOOK_THEME ?? 'steel',
  },
  decorators: [
    (Story, { globals }) => {
      document.documentElement.dataset.frTheme = globals.theme;
      return createElement(
        SoundProvider,
        { muted: globals.sound !== 'on' },
        createElement(Story),
      );
    },
  ],
};

export default preview;
