import type { PostMeta } from '@/modules/blog/lib/parse-post';

export type DetourPostKind = 'latest' | 'sameShelf' | 'firstNote';

export type DetourPost = {
  kind: DetourPostKind;
  post: PostMeta;
};

function sharedTagCount(post: PostMeta, tags: ReadonlySet<string>): number {
  return post.tags.reduce((count, tag) => count + (tags.has(tag) ? 1 : 0), 0);
}

/**
 * Picks up to three posts for the 404 shelf: newest, oldest and, when there is
 * a remaining post, the one sharing the most tags with the newest (newer wins ties).
 */
export function pickDetourPosts(posts: PostMeta[]): DetourPost[] {
  if (posts.length === 0) return [];

  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const latest = sorted[0];
  const firstNote = sorted[sorted.length - 1];
  if (!latest || !firstNote) return [];

  const picks: DetourPost[] = [{ kind: 'latest', post: latest }];
  const middle = sorted.slice(1, -1);

  if (middle.length > 0) {
    const latestTags = new Set(latest.tags);
    let best = middle[0];
    let bestScore = -1;

    for (const candidate of middle) {
      const score = sharedTagCount(candidate, latestTags);
      if (score > bestScore) {
        best = candidate;
        bestScore = score;
      }
    }

    if (best) picks.push({ kind: 'sameShelf', post: best });
  }

  if (firstNote !== latest) picks.push({ kind: 'firstNote', post: firstNote });

  return picks;
}
