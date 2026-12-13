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
    environment: 'node',
    include: ['src/**/*.test.ts', 'vite-plugins/**/*.test.ts'],
  },
});
