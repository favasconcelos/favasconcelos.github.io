import { resolve } from 'path';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

import { blogFeedPlugin } from './vite-plugins/blog-feed';
import { blogMetaPlugin } from './vite-plugins/blog-meta';
import { blogPrerenderPlugin } from './vite-plugins/blog-prerender';

export default defineConfig({
  plugins: [react(), tailwindcss(), blogMetaPlugin(), blogFeedPlugin(), blogPrerenderPlugin()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
});
