import { resolve } from 'node:path';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

import { blogFeedPlugin } from './vite-plugins/blog-feed.ts';
import { blogMetaPlugin } from './vite-plugins/blog-meta.ts';
import { blogPrerenderPlugin } from './vite-plugins/blog-prerender.ts';

export default defineConfig({
  plugins: [react(), tailwindcss(), blogMetaPlugin(), blogFeedPlugin(), blogPrerenderPlugin()],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
    },
  },
});
