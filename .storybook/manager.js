import { addons } from 'storybook/manager-api';
import { themes } from 'storybook/theming';
import { storybookThemes } from './storybookThemes';

const FULL_PAGES = [
  'welcome--welcome',
  'what-s-included--whats-included',
  'design-foundations--design-foundations',
  'themes--themes',
  'icons--icons',
  'sounds--sounds',
  'changelog--changelog',
];

/* Customizes Storybook's own interface. The styles for the name are in manager-head.html. */
addons.setConfig({
  // Every group in the sidebar starts closed. Add any new group here, in lowercase.
  sidebar: { collapsedRoots: ['demos', 'components'] },
  layoutCustomisations: {
    // These pages have no controls or actions, so they get the space instead
    showPanel: ({ storyId }, defaultValue) => (
      FULL_PAGES.includes(storyId) ? false : defaultValue
    ),
  },
  theme: {
    // Light or dark, to match the computer's setting
    ...storybookThemes[themes.normal.base],
    brandTitle: '<span class="project-name">react-futuristic-retro-ui</span>',
    // Without this, it shows Storybook's logo instead of the name
    brandImage: null,
  },
});
