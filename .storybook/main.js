/** @type {import('@storybook/react-vite').StorybookConfig} */
const config = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx)'],
  // For the project's name in the sidebar
  staticDirs: [{ from: '../src/styles/fonts', to: '/fonts' }],
  addons: ['@storybook/addon-docs', '@storybook/addon-vitest', '@storybook/addon-a11y'],
  // Sorts the groups, and the components in each, by name, except that Welcome, Design
  // Foundations and Changelog are first, and Themes and Components are the last two groups. Stories
  // keep the order in their file.
  storySorts: [
    {
      method: 'alphabetical',
      order: ['Welcome', 'Design Foundations', 'Changelog', '*', 'Themes', 'Components'],
    },
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
};

export default config;
