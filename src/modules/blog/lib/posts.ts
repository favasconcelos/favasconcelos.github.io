import { parsePost, type Post } from '@/modules/blog/lib/parse-post';

const files = import.meta.glob<string>('/src/modules/blog/content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/**
 * Parses every markdown file and rejects duplicate slugs.
 * Throws with the offending path when parsing or the duplicate check fails.
 */
export function collectPosts(files: Record<string, string>): Post[] {
  const slugs = new Set<string>();

  return Object.entries(files).map(([path, raw]) => {
    const post = parsePost(path, raw);
    if (slugs.has(post.slug)) throw new Error(`Duplicate post slug "${post.slug}" (${path})`);
    slugs.add(post.slug);
    return post;
  });
}

/** Returns a new array sorted newest first by ISO date. */
export function sortPosts(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

/** Drops drafts unless `includeDrafts` is true. */
export function visiblePosts(posts: Post[], includeDrafts: boolean): Post[] {
  return includeDrafts ? posts : posts.filter((post) => !post.draft);
}

/** Unique tags across the given posts, alphabetically sorted. */
export function collectTags(posts: Post[]): string[] {
  return [...new Set(posts.flatMap((post) => post.tags))].sort();
}

const allPosts = collectPosts(files);
const posts: Post[] = sortPosts(visiblePosts(allPosts, import.meta.env.DEV));

/** Published posts, newest first. Drafts are included only in dev. */
export function getPosts(): Post[] {
  return posts;
}

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

/** Unique tags across the visible posts, alphabetically sorted. */
export function getTags(): string[] {
  return collectTags(posts);
}
