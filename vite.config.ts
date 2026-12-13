import { resolve } from 'path';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

import { blogFeedPlugin } from './vite-plugins/blog-feed';
import { blogMetaPlugin } from './vite-plugins/blog-meta';

export default defineConfig({
  plugins: [react(), tailwindcss(), blogMetaPlugin(), blogFeedPlugin()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
});
