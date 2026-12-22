import { resolve } from 'node:path';

import { sentryVitePlugin } from '@sentry/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

import { blogFeedPlugin, loadPublishedPosts } from './vite-plugins/blog-feed.ts';
import { blogMetaPlugin } from './vite-plugins/blog-meta.ts';
import { buildPrerenderPages } from './vite-plugins/prerender-routes.ts';

const sentryAuthToken = process.env.SENTRY_AUTH_TOKEN;
const posts = loadPublishedPosts(resolve(import.meta.dirname, 'src/modules/blog/content/posts'));

export default defineConfig({
  build: {
    // Emit hidden maps only when they can be uploaded and removed again.
    sourcemap: sentryAuthToken ? 'hidden' : false,
  },
  environments: {
    // Keep the static site at dist/ for Cloudflare Pages; server output is build-only.
    client: { build: { outDir: 'dist' } },
    ssr: { build: { outDir: 'dist-ssr' } },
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
    blogMetaPlugin(),
    tanstackStart({
      prerender: {
        enabled: true,
        autoStaticPathsDiscovery: false,
        crawlLinks: false,
        failOnError: true,
      },
      pages: buildPrerenderPages(posts),
    }),
    react(),
    blogFeedPlugin(),
    ...(sentryAuthToken
      ? [
          sentryVitePlugin({
            org: 'poco-da-panela',
            project: 'avasconcelos-web',
            authToken: sentryAuthToken,
            sourcemaps: { filesToDeleteAfterUpload: ['./dist/**/*.map'] },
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
