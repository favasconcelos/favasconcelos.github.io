import type { APIRoute } from 'astro';

import { buildSitemap } from '@/modules/blog/lib/blog-feed';
import { getPosts } from '@/modules/blog/lib/posts';

/** Builds the static localized sitemap with hreflang alternates. */
export const GET: APIRoute = async () => {
  const posts = await getPosts();

  return new Response(buildSitemap(posts), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
