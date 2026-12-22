import { getCollection, type CollectionEntry } from 'astro:content';

import { readingTimeMinutes, type PostMeta } from '@/modules/blog/lib/parse-post';
import { assertUniqueSlugs, collectTags, sortPosts, visiblePosts } from '@/modules/blog/lib/post-collection';
import { isDev } from '@/shared/config/env';

export type PostEntry = CollectionEntry<'blog'>;

export type PostWithEntry = {
  meta: PostMeta;
  entry: PostEntry;
};

/** Converts a content collection entry into the metadata shape used by pages and feeds. */
export function toPostMeta(entry: PostEntry): PostMeta {
  const filename = entry.filePath?.split('/').pop() ?? `${entry.id}.md`;

  return {
    slug: entry.id,
    title: entry.data.title,
    date: entry.data.date.toISOString().slice(0, 10),
    summary: entry.data.summary,
    tags: entry.data.tags,
    draft: entry.data.draft,
    readingTimeMinutes: readingTimeMinutes(entry.body ?? ''),
    filename,
  };
}

/** Published posts with their content entries, newest first. Drafts are included only in dev. */
export async function getPostsWithEntries(): Promise<PostWithEntry[]> {
  const entries = await getCollection('blog');
  const pairs = entries.map((entry) => ({ entry, meta: toPostMeta(entry) }));
  const pairsBySlug = new Map(pairs.map((pair) => [pair.meta.slug, pair]));

  assertUniqueSlugs(pairs.map((pair) => pair.meta));

  const visible = visiblePosts(
    pairs.map((pair) => pair.meta),
    isDev(),
  );

  return sortPosts(visible).map((meta) => {
    const pair = pairsBySlug.get(meta.slug);
    if (!pair) throw new Error(`Missing content entry for post "${meta.slug}"`);
    return pair;
  });
}

/** Published post metadata, newest first. */
export async function getPosts(): Promise<PostMeta[]> {
  return (await getPostsWithEntries()).map(({ meta }) => meta);
}

/** Finds one visible post entry by slug. */
export async function getPostEntry(slug: string): Promise<PostWithEntry | undefined> {
  return (await getPostsWithEntries()).find(({ meta }) => meta.slug === slug);
}

/** Unique tags across the visible posts, alphabetically sorted. */
export async function getTags(): Promise<string[]> {
  return collectTags(await getPosts());
}
