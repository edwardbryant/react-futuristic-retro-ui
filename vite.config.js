/// <reference types="vitest/config" />
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';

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

// Both sets of tests run in a real browser. Vitest changes the settings it's given, so each needs its own.
const getBrowser = () => ({
  enabled: true,
  headless: true,
  screenshotFailures: false,
  provider: playwright({}),
  instances: [{ browser: 'chromium' }],
});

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
    },
    sourcemap: true,
  },
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          // Runs every story as a test
          storybookTest({ configDir: resolve(import.meta.dirname, '.storybook') }),
        ],
        test: {
          name: 'storybook',
          setupFiles: ['.storybook/vitest.setup.js'],
          browser: getBrowser(),
        },
      },
      {
        extends: true,
        // Tests the logic that stories can't easily show
        test: {
          name: 'unit',
          include: ['src/**/*.test.{js,jsx}'],
          browser: getBrowser(),
        },
      },
    ],
  },
});
