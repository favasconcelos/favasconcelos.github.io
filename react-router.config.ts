import type { Config } from '@react-router/dev/config';

import { getPrerenderPaths } from './vite-plugins/prerender-paths.ts';

export default {
  appDirectory: 'src',
  buildDirectory: 'build',
  ssr: false,
  prerender: {
    paths: getPrerenderPaths(),
    concurrency: 4,
  },
} satisfies Config;
