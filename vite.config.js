/// <reference types="vitest/config" />
import { resolve } from 'node:path';
import process from 'node:process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { themes } from './.storybook/themes.js';

const srcDir = resolve(import.meta.dirname, 'src');

/*
 * Puts all of the library's CSS in a cascade layer called fr. Styles outside a layer always beat
 * styles inside one, so users can override anything with a single class and no !important.
 */
const cascadeLayer = {
  postcssPlugin: 'fr-cascade-layer',
  Once(root, { AtRule }) {
    if (!root.source?.input.file?.startsWith(srcDir)) return;
    const layer = new AtRule({ name: 'layer', params: 'fr', source: root.source });
    layer.append(root.nodes);
    root.append(layer);
  },
};

// All the tests run in a real browser. Vitest changes the settings it's given, so each needs its own.
const getBrowser = (options = {}) => ({
  enabled: true,
  headless: true,
  screenshotFailures: false,
  provider: playwright(options),
  instances: [{ browser: 'chromium' }],
});

// The stories run in every theme, to check the color contrast in each. Storybook's own test panel only
// needs one.
const testedThemes = process.env.VITEST_STORYBOOK === 'true' ? themes.slice(0, 1) : themes;

export default defineConfig({
  plugins: [react()],
  css: {
    postcss: { plugins: [cascadeLayer] },
    modules: {
      // Class names are public, so users can target them. The prefix stops them clashing with an app's own.
      generateScopedName: 'fr-[local]',
    },
  },
  build: {
    lib: {
      entry: {
        index: resolve(import.meta.dirname, 'src/index.js'),
        // Separate file, so apps that don't use sounds never load them
        sounds: resolve(import.meta.dirname, 'src/sounds/index.js'),
      },
      formats: ['es', 'cjs'],
      fileName: (format, name) => `${name}.${format === 'es' ? 'js' : 'cjs'}`,
      cssFileName: 'style',
    },
    rollupOptions: {
      // Never bundle React: the consuming app provides it.
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      // Lets server components use the library, such as pages in Next.js. Has to be first in every file.
      output: { banner: "'use client';" },
    },
    sourcemap: true,
  },
  test: {
    projects: [
      ...testedThemes.map(({ value: theme }) => ({
        extends: true,
        plugins: [
          // Runs every story as a test
          storybookTest({ configDir: resolve(import.meta.dirname, '.storybook') }),
        ],
        test: {
          name: `stories-${theme}`,
          env: { STORYBOOK_THEME: theme },
          setupFiles: ['.storybook/vitest.setup.js'],
          browser: getBrowser(),
        },
      })),
      {
        extends: true,
        // Tests the logic that stories can't easily show
        test: {
          name: 'unit',
          include: ['src/**/*.test.{js,jsx}'],
          browser: getBrowser(),
        },
      },
      {
        extends: true,
        // The same movement tests as in unit, but in a browser set to prefer reduced motion
        test: {
          name: 'reduced-motion',
          include: ['src/movement.test.jsx'],
          browser: getBrowser({ contextOptions: { reducedMotion: 'reduce' } }),
        },
      },
    ],
  },
});
