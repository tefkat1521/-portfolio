import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: './',
  build: { outDir: 'build' },
  oxc: { jsx: { runtime: 'automatic' } },
  test: { globals: true, environment: 'jsdom', setupFiles: './src/setupTests.js' },
});
