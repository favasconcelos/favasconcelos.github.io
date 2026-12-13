import { describe, expect, it } from 'vitest';

import { type PostMeta } from '@/modules/blog/lib/parse-post';
import { assertUniqueSlugs, collectTags, sortPosts, visiblePosts } from '@/modules/blog/lib/post-collection';

function makePost(overrides: Partial<PostMeta> = {}): PostMeta {
  return {
    slug: 'a-post',
    title: 'A post',
    date: '2026-01-01',
    summary: 'A summary.',
    tags: [],
    draft: false,
    readingTimeMinutes: 1,
    filename: 'a-post.md',
    ...overrides,
  };
}

describe('assertUniqueSlugs', () => {
  it('accepts unique slugs', () => {
    expect(() => assertUniqueSlugs([makePost({ slug: 'one' }), makePost({ slug: 'two' })])).not.toThrow();
  });

  it('throws on duplicate slugs', () => {
    expect(() => assertUniqueSlugs([makePost({ slug: 'one', filename: 'a-one.md' }), makePost({ slug: 'one', filename: 'b-one.md' })])).toThrow('Duplicate post slug "one"');
  });
});

describe('sortPosts', () => {
  it('sorts newest first without mutating the input', () => {
    const input = [makePost({ slug: 'old', date: '2026-01-01' }), makePost({ slug: 'new', date: '2026-03-01' }), makePost({ slug: 'middle', date: '2026-02-01' })];

    expect(sortPosts(input).map((post) => post.slug)).toEqual(['new', 'middle', 'old']);
    expect(input.map((post) => post.slug)).toEqual(['old', 'new', 'middle']);
  });
});

describe('visiblePosts', () => {
  const published = makePost({ slug: 'published' });
  const draft = makePost({ slug: 'draft', draft: true });

  it('drops drafts outside dev', () => {
    expect(visiblePosts([published, draft], false).map((post) => post.slug)).toEqual(['published']);
  });

  it('keeps drafts in dev', () => {
    expect(visiblePosts([published, draft], true).map((post) => post.slug)).toEqual(['published', 'draft']);
  });
});

describe('collectTags', () => {
  it('returns unique tags in alphabetical order', () => {
    const posts = [makePost({ tags: ['tooling', 'weekly'] }), makePost({ tags: ['weekly', 'cli'] })];

    expect(collectTags(posts)).toEqual(['cli', 'tooling', 'weekly']);
  });
});
