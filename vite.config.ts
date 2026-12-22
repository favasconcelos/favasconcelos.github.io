import { resolve } from 'node:path';

import { reactRouter } from '@react-router/dev/vite';
import { sentryVitePlugin } from '@sentry/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

import { blogFeedPlugin } from './vite-plugins/blog-feed.ts';
import { blogMetaPlugin } from './vite-plugins/blog-meta.ts';
import { legacyRedirectsPlugin } from './vite-plugins/legacy-redirects.ts';

const sentryAuthToken = process.env.SENTRY_AUTH_TOKEN;

export default defineConfig({
  build: {
    // Emit hidden maps only when they can be uploaded and removed again.
    sourcemap: sentryAuthToken ? 'hidden' : false,
  },
  // Browser profiling needs this response header; production gets it from public/_headers.
  server: {
    headers: { 'Document-Policy': 'js-profiling' },
  },
  preview: {
    headers: { 'Document-Policy': 'js-profiling' },
  },
  plugins: [
    tailwindcss(),
    reactRouter(),
    blogMetaPlugin(),
    blogFeedPlugin(),
    legacyRedirectsPlugin(),
    ...(sentryAuthToken
      ? [
          sentryVitePlugin({
            org: 'poco-da-panela',
            project: 'avasconcelos-web',
            authToken: sentryAuthToken,
            sourcemaps: { filesToDeleteAfterUpload: ['./build/client/**/*.map'] },
          }),
        ]
      : []),
  ],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
    },
  },
});
