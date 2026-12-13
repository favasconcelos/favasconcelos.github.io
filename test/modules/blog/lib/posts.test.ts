import { describe, expect, it } from 'vitest';

import { getPost, getPosts, loadPostBody } from '@/modules/blog/lib/posts';

function firstPost() {
  const post = getPosts()[0];
  if (!post) throw new Error('Expected at least one post');
  return post;
}

describe('getPosts', () => {
  it('returns metadata without bodies, newest first', () => {
    const posts = getPosts();
    const dates = posts.map((post) => post.date);

    expect(posts.length).toBeGreaterThan(0);
    expect(posts.every((post) => !('body' in post))).toBe(true);
    expect(dates).toEqual([...dates].sort().reverse());
  });
});

describe('getPost', () => {
  it('finds a post by slug', () => {
    const post = firstPost();

    expect(getPost(post.slug)?.title).toBe(post.title);
  });

  it('returns undefined for an unknown slug', () => {
    expect(getPost('missing')).toBeUndefined();
  });
});

describe('loadPostBody', () => {
  it('loads and strips the frontmatter from one post', async () => {
    const body = await loadPostBody(firstPost().slug);

    expect(body.length).toBeGreaterThan(0);
    expect(body.startsWith('---')).toBe(false);
  });

  it('returns an empty string for an unknown slug', async () => {
    await expect(loadPostBody('missing')).resolves.toBe('');
  });
});
