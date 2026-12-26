/** @type {import('@storybook/react-vite').StorybookConfig} */
const config = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-vitest', '@storybook/addon-a11y'],
  // Sorts the groups, and the components in each, by name. Stories keep the order in their file.
  storySorts: [{ method: 'alphabetical' }],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
};

export default config;
