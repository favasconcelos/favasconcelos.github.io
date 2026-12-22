import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { buildPrerenderPaths, getPrerenderPaths } from '../../vite-plugins/prerender-paths.ts';

describe('buildPrerenderPaths', () => {
  it('covers home, blog, every post and 404 for all public locales', () => {
    expect(buildPrerenderPaths(['hello-world', 'second-post'])).toEqual([
      '/en',
      '/en/blog',
      '/en/blog/hello-world',
      '/en/blog/second-post',
      '/en/404',
      '/pt',
      '/pt/blog',
      '/pt/blog/hello-world',
      '/pt/blog/second-post',
      '/pt/404',
      '/es',
      '/es/blog',
      '/es/blog/hello-world',
      '/es/blog/second-post',
      '/es/404',
    ]);
  });

  it('reads published post slugs from disk and skips drafts', () => {
    const root = mkdtempSync(join(tmpdir(), 'prerender-paths-'));
    const postsDir = join(root, 'src/modules/blog/content/posts');
    mkdirSync(postsDir, { recursive: true });
    writeFileSync(join(postsDir, '2026-11-04-hello-world.md'), ['---', "title: 'Hello, world'", 'date: 2026-11-04', 'summary: A summary.', '---', '', 'Body.'].join('\n'));
    writeFileSync(join(postsDir, '2026-11-05-draft.md'), ['---', "title: 'Draft'", 'date: 2026-11-05', 'summary: Draft.', 'draft: true', '---', '', 'Body.'].join('\n'));

    try {
      const paths = getPrerenderPaths(root);

      expect(paths).toContain('/en/blog/hello-world');
      expect(paths).toContain('/pt/blog/hello-world');
      expect(paths).toContain('/es/blog/hello-world');
      expect(paths).not.toContain('/en/blog/draft');
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
