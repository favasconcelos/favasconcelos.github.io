import { describe, expect, it } from 'vitest';

import { type Post } from '@/modules/blog/lib/parse-post';
import { collectPosts, collectTags, sortPosts, visiblePosts } from '@/modules/blog/lib/posts';

function makePost(overrides: Partial<Post> = {}): Post {
  return {
    slug: 'a-post',
    title: 'A post',
    date: '2026-01-01',
    summary: 'A summary.',
    tags: [],
    draft: false,
    body: 'Body.',
    readingTimeMinutes: 1,
    ...overrides,
  };
}

const markdown = (title: string, date = '2026-01-01') => `---\ntitle: '${title}'\ndate: ${date}\nsummary: A summary.\n---\n\nBody.\n`;

describe('collectPosts', () => {
  it('parses every file and derives slugs from the paths', () => {
    const posts = collectPosts({
      '2026-01-01-one.md': markdown('One'),
      '2026-01-02-two.md': markdown('Two', '2026-01-02'),
    });

    expect(posts.map((post) => post.slug)).toEqual(['one', 'two']);
  });

  it('throws on duplicate slugs', () => {
    expect(() =>
      collectPosts({
        '2026-01-01-one.md': markdown('One'),
        '2025-01-01-one.md': markdown('Two'),
      }),
    ).toThrow('Duplicate post slug "one"');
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
