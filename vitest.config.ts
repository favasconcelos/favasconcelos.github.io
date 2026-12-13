import { resolve } from 'node:path';

import { defineConfig } from 'vitest/config';

import { blogMetaPlugin } from './vite-plugins/blog-meta.ts';

export default defineConfig({
  plugins: [blogMetaPlugin()],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
    },
  },
  test: {
    environment: 'jsdom',
    pool: 'vmThreads',
    setupFiles: ['src/test/setup.ts'],
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx', 'vite-plugins/**/*.test.ts'],
  },
});
