import { unified } from '@astrojs/markdown-remark';
import react from '@astrojs/react';
import { sentryVitePlugin } from '@sentry/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import rehypeHighlight from 'rehype-highlight';

import { rehypeMarkdownEnhance } from './src/modules/blog/lib/rehype-markdown-enhance';

const sentryAuthToken = process.env.SENTRY_AUTH_TOKEN;

export default defineConfig({
  site: 'https://avasconcelos.com',
  output: 'static',
  integrations: [react()],
  markdown: {
    syntaxHighlight: false,
    processor: unified({
      rehypePlugins: [rehypeHighlight, rehypeMarkdownEnhance],
      smartypants: false,
    }),
  },
  vite: {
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
  },
});
