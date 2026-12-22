import { describe, expect, it } from 'vitest';

import type { PostMeta } from '@/modules/blog/lib/parse-post';
import { pickDetourPosts } from '@/modules/not-found/lib/pick-detour-posts';

function makePost(slug: string, date: string, tags: string[] = []): PostMeta {
  return {
    slug,
    date,
    title: slug,
    summary: `${slug} summary`,
    tags,
    draft: false,
    readingTimeMinutes: 1,
    filename: `${date}-${slug}.md`,
  };
}

describe('pickDetourPosts', () => {
  it('returns no posts for an empty archive', () => {
    expect(pickDetourPosts([])).toEqual([]);
  });

  it('shows a single post once as latest', () => {
    const only = makePost('only', '2026-12-01');
    const picks = pickDetourPosts([only]);

    expect(picks).toHaveLength(1);
    expect(picks[0]).toMatchObject({ kind: 'latest', post: only });
  });

  it('shows latest and first note for two posts, newest first even when input is unsorted', () => {
    const older = makePost('older', '2026-11-04');
    const newer = makePost('newer', '2026-12-13');

    const picks = pickDetourPosts([older, newer]);

    expect(picks.map((pick) => [pick.kind, pick.post.slug])).toEqual([
      ['latest', 'newer'],
      ['firstNote', 'older'],
    ]);
  });

  it('picks latest, same shelf and first note from three posts', () => {
    const picks = pickDetourPosts([makePost('middle', '2026-11-07', ['cli']), makePost('oldest', '2026-11-04'), makePost('newest', '2026-12-13', ['cli'])]);

    expect(picks.map((pick) => [pick.kind, pick.post.slug])).toEqual([
      ['latest', 'newest'],
      ['sameShelf', 'middle'],
      ['firstNote', 'oldest'],
    ]);
  });

  it('chooses the remaining post with the most shared tags with the newest', () => {
    const picks = pickDetourPosts([
      makePost('newest', '2026-12-13', ['a', 'b']),
      makePost('recent-match', '2026-11-08', ['a']),
      makePost('best-match', '2026-11-06', ['a', 'b']),
      makePost('oldest', '2026-11-04', []),
    ]);

    expect(picks.map((pick) => [pick.kind, pick.post.slug])).toEqual([
      ['latest', 'newest'],
      ['sameShelf', 'best-match'],
      ['firstNote', 'oldest'],
    ]);
  });

  it('breaks same-shelf tag ties toward the newer post', () => {
    const picks = pickDetourPosts([
      makePost('newest', '2026-12-13', ['a', 'b']),
      makePost('newer-tie', '2026-11-08', ['a']),
      makePost('older-tie', '2026-11-06', ['b']),
      makePost('oldest', '2026-11-04', []),
    ]);

    expect(picks.find((pick) => pick.kind === 'sameShelf')?.post.slug).toBe('newer-tie');
  });
});
