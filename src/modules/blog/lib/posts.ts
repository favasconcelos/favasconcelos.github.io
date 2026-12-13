import { splitFrontmatter } from '@/modules/blog/lib/frontmatter';
import type { PostMeta } from '@/modules/blog/lib/parse-post';
import { assertUniqueSlugs, collectTags, sortPosts, visiblePosts } from '@/modules/blog/lib/post-collection';

const metaFiles = import.meta.glob<PostMeta>('/src/modules/blog/content/posts/*.md', {
  query: '?meta',
  import: 'default',
  eager: true,
});

const bodyLoaders = import.meta.glob<string>('/src/modules/blog/content/posts/*.md', {
  query: '?raw',
  import: 'default',
});

const loadersByFilename = new Map(Object.entries(bodyLoaders).map(([path, load]) => [path.split('/').pop() ?? path, load]));
const bodyCache = new Map<string, Promise<string>>();

const allPosts = Object.values(metaFiles);
assertUniqueSlugs(allPosts);

const posts: PostMeta[] = sortPosts(visiblePosts(allPosts, import.meta.env.DEV));

/** Published posts, newest first. Drafts are included only in dev. */
export function getPosts(): PostMeta[] {
  return posts;
}

/** Metadata for a visible post, without its body. */
export function getPost(slug: string): PostMeta | undefined {
  return posts.find((post) => post.slug === slug);
}

/** Loads and parses only the markdown body for a post. */
export function loadPostBody(slug: string): Promise<string> {
  const cached = bodyCache.get(slug);
  if (cached) return cached;

  const post = getPost(slug);
  const load = post ? loadersByFilename.get(post.filename) : undefined;
  const promise = post && load ? load().then((raw) => splitFrontmatter(raw)?.body ?? '') : Promise.resolve('');

  bodyCache.set(slug, promise);
  return promise;
}

/** Unique tags across the visible posts, alphabetically sorted. */
export function getTags(): string[] {
  return collectTags(posts);
}
