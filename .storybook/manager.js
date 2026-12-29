import { addons } from 'storybook/manager-api';
import { themes } from 'storybook/theming';

/* Amber in place of Storybook's blue. The library's own amber is too faint on a light background. */
const highlights = {
  light: {
    colorSecondary: '#8f5a00',
    barHoverColor: '#6b3f00',
    barSelectedColor: '#8f5a00',
    appHoverBg: '#fbeed3',
  },
  dark: {
    // Storybook darkens this behind the selected story, where its white text needs enough contrast
    colorSecondary: '#f0a500',
    barHoverColor: '#ffd27a',
    barSelectedColor: '#ffb000',
    appHoverBg: '#3a2a0a',
  },
};

/* Customizes Storybook's own interface. The styles for the name are in manager-head.html. */
addons.setConfig({
  theme: {
    // Light or dark, to match the computer's setting
    ...themes.normal,
    ...highlights[themes.normal.base],
    brandTitle: '<span class="project-name">react-futuristic-retro-ui</span>',
    // Without this, it shows Storybook's logo instead of the name
    brandImage: null,
  },
});
