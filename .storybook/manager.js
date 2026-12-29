import { addons } from 'storybook/manager-api';
import { themes } from 'storybook/theming';
import { storybookThemes } from './storybookThemes';

/* Customizes Storybook's own interface. The styles for the name are in manager-head.html. */
addons.setConfig({
  theme: {
    // Light or dark, to match the computer's setting
    ...storybookThemes[themes.normal.base],
    brandTitle: '<span class="project-name">react-futuristic-retro-ui</span>',
    // Without this, it shows Storybook's logo instead of the name
    brandImage: null,
  },
});
