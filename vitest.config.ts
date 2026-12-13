import { resolve } from 'node:path';

import { coverageConfigDefaults, defineConfig } from 'vitest/config';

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
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary', 'json'],
      // Keep the report available when the suite fails, so CI can still comment.
      reportOnFailure: true,
      // Markdown content is not executable code.
      exclude: [...coverageConfigDefaults.exclude, '**/*.md'],
    },
  },
});
