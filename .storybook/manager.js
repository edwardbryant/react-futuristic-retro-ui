import { addons } from 'storybook/manager-api';
import { themes } from 'storybook/theming';
import { storybookThemes } from './storybookThemes';

/* Customizes Storybook's own interface. The styles for the name are in manager-head.html. */
addons.setConfig({
  // Every group in the sidebar starts closed. Add any new group here, in lowercase.
  sidebar: { collapsedRoots: ['demos', 'icons', 'sounds', 'themes', 'components'] },
  layoutCustomisations: {
    // The welcome page has no controls or actions, so it gets the space instead
    showPanel: ({ storyId }, defaultValue) => (storyId === 'welcome--welcome' ? false : defaultValue),
  },
  theme: {
    // Light or dark, to match the computer's setting
    ...storybookThemes[themes.normal.base],
    brandTitle: '<span class="project-name">react-futuristic-retro-ui</span>',
    // Without this, it shows Storybook's logo instead of the name
    brandImage: null,
  },
});
