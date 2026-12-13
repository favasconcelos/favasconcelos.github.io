import { readFileSync } from 'node:fs';

import type { Plugin } from 'vite';

import { parsePost, type PostMeta } from '../src/modules/blog/lib/parse-post.ts';

const META_QUERY = '?meta';

/**
 * Turns `*.md?meta` imports into a validated metadata-only module, so list
 * pages can load post metadata without bundling every markdown body.
 */
export function blogMetaPlugin(): Plugin {
  return {
    name: 'blog-meta',
    enforce: 'pre',
    load(id) {
      if (!id.endsWith(META_QUERY)) return;

      const path = id.slice(0, -META_QUERY.length);
      const { slug, title, date, summary, tags, draft, readingTimeMinutes, filename } = parsePost(path, readFileSync(path, 'utf8'));
      const meta: PostMeta = { slug, title, date, summary, tags, draft, readingTimeMinutes, filename };

      return `export default ${JSON.stringify(meta)};`;
    },
  };
}
