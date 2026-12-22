import { resolve } from 'node:path';

import { PUBLIC_LOCALE_SEGMENTS } from '../src/shared/i18n/locale-routes.ts';
import { loadPublishedPosts } from './blog-feed.ts';

/** Builds the static paths for every locale's home, blog, post and 404 page. */
export function buildPrerenderPaths(postSlugs: string[]): string[] {
  return PUBLIC_LOCALE_SEGMENTS.flatMap((segment) => [`/${segment}`, `/${segment}/blog`, ...postSlugs.map((slug) => `/${segment}/blog/${slug}`), `/${segment}/404`]);
}

/** Reads published slugs from disk and returns every localized prerender path. */
export function getPrerenderPaths(root = process.cwd()): string[] {
  const postsDir = resolve(root, 'src/modules/blog/content/posts');
  return buildPrerenderPaths(loadPublishedPosts(postsDir).map((post) => post.slug));
}
