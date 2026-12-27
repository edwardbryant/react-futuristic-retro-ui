/// <reference types="vitest/config" />
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';

export default defineConfig({
  plugins: [react()],
  css: {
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
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
