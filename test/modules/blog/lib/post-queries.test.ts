import { describe, expect, it } from 'vitest';

import { POST_BODY_GC_TIME, POST_BODY_STALE_TIME, postQueries } from '@/modules/blog/lib/post-queries';

describe('postQueries', () => {
  it('builds hierarchical query keys', () => {
    expect(postQueries.all()).toEqual(['blog', 'posts']);
    expect(postQueries.detail('hello-world')).toEqual(['blog', 'posts', 'hello-world']);
    expect(postQueries.body('hello-world')).toEqual(['blog', 'posts', 'hello-world', 'body']);
  });

  it('keeps post bodies fresh for the session', () => {
    const options = postQueries.bodyOptions('hello-world');

    expect(options.queryKey).toEqual(postQueries.body('hello-world'));
    expect(options.staleTime).toBe(POST_BODY_STALE_TIME);
    expect(options.gcTime).toBe(POST_BODY_GC_TIME);
  });
});
