import { resolve } from 'node:path';

import { defineConfig } from 'vitest/config';

import { blogMetaPlugin } from './vite-plugins/blog-meta.ts';

export default defineConfig({
  plugins: [blogMetaPlugin()],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
      '@test': resolve(import.meta.dirname, 'test'),
    },
  },
  test: {
    environment: 'jsdom',
    pool: 'vmThreads',
    setupFiles: ['test/setup.ts'],
    include: ['test/**/*.test.ts', 'test/**/*.test.tsx'],
  },
});
