import { themes } from 'storybook/theming';

/*
 * Storybook's own light and dark looks, with amber in place of the blue. The library's own amber is
 * too faint on a light background, so the light one is darker.
 */
export const storybookThemes = {
  light: {
    ...themes.light,
    colorSecondary: '#8f5a00',
    barHoverColor: '#6b3f00',
    barSelectedColor: '#8f5a00',
    appHoverBg: '#fbeed3',
  },
  dark: {
    ...themes.dark,
    // Storybook darkens this behind the selected story, where its white text needs enough contrast
    colorSecondary: '#f0a500',
    barHoverColor: '#ffd27a',
    barSelectedColor: '#ffb000',
    appHoverBg: '#3a2a0a',
  },
};
