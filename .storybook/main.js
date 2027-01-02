/** @type {import('@storybook/react-vite').StorybookConfig} */
const config = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx)'],
  // For the project's name in the sidebar
  staticDirs: [{ from: '../src/styles/fonts', to: '/fonts' }],
  addons: ['@storybook/addon-docs', '@storybook/addon-vitest', '@storybook/addon-a11y'],
  // Sorts the groups, and the components in each, by name, except that Welcome, What's
  // Included, Design Foundations, Themes, Icons, Sounds and Changelog are first, and Components is
  // the last group. Stories keep the order in their file.
  storySorts: [
    {
      method: 'alphabetical',
      order: [
        'Welcome',
        "What's Included",
        'Design Foundations',
        'Themes',
        'Icons',
        'Sounds',
        'Changelog',
        '*',
        'Components',
      ],
    },
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
};

export default config;
