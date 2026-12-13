import { queryOptions } from '@tanstack/react-query';

import { loadPostBody } from '@/modules/blog/lib/posts';

/** Markdown bodies are immutable per build, so keep them for the session. */
export const POST_BODY_STALE_TIME = Infinity;
export const POST_BODY_GC_TIME = Infinity;

/** Hierarchical query keys and options for blog data. */
export const postQueries = {
  all: () => ['blog', 'posts'] as const,
  detail: (slug: string) => [...postQueries.all(), slug] as const,
  body: (slug: string) => [...postQueries.detail(slug), 'body'] as const,
  bodyOptions: (slug: string) =>
    queryOptions({
      queryKey: postQueries.body(slug),
      queryFn: () => loadPostBody(slug),
      staleTime: POST_BODY_STALE_TIME,
      gcTime: POST_BODY_GC_TIME,
    }),
};
