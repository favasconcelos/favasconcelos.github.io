import type { APIRoute } from 'astro';

import { buildRss } from '@/modules/blog/lib/blog-feed';
import { getPosts } from '@/modules/blog/lib/posts';

/** Builds the static RSS feed for the published English posts. */
export const GET: APIRoute = async () => {
  const posts = await getPosts();

  return new Response(buildRss(posts), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
