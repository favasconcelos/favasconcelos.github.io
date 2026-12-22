import { useQuery, type UseQueryResult } from '@tanstack/react-query';

import { postQueries } from '@/modules/blog/lib/post-queries';

/** Loads the markdown body for a post through the query cache, optionally seeded by loader data. */
export function usePostBody(slug: string | undefined, initialBody?: string): UseQueryResult<string> {
  return useQuery({
    ...postQueries.bodyOptions(slug ?? ''),
    enabled: Boolean(slug),
    ...(initialBody !== undefined ? { initialData: initialBody } : {}),
  });
}
