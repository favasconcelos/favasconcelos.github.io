import type { PostMeta } from '@/modules/blog/lib/parse-post';

/** Returns a new array sorted newest first by ISO date. */
export function sortPosts(posts: PostMeta[]): PostMeta[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

/** Drops drafts unless `includeDrafts` is true. */
export function visiblePosts(posts: PostMeta[], includeDrafts: boolean): PostMeta[] {
  return includeDrafts ? posts : posts.filter((post) => !post.draft);
}

/** Unique tags across the given posts, alphabetically sorted. */
export function collectTags(posts: PostMeta[]): string[] {
  return [...new Set(posts.flatMap((post) => post.tags))].sort();
}

/** Throws when two posts resolve to the same slug. */
export function assertUniqueSlugs(posts: PostMeta[]): void {
  const slugs = new Set<string>();

  for (const post of posts) {
    if (slugs.has(post.slug)) throw new Error(`Duplicate post slug "${post.slug}" (${post.filename})`);
    slugs.add(post.slug);
  }
}
