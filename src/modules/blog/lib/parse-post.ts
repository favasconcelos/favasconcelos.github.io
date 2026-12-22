import { z } from 'astro/zod';
import { parse } from 'yaml';

import { splitFrontmatter } from './frontmatter.ts';

const WORDS_PER_MINUTE = 200;
const DATE_PREFIX = /^\d{4}-\d{2}-\d{2}-/;

export const postFrontmatterSchema = z.object({
  title: z.string().min(1),
  date: z.coerce.date(),
  summary: z.string().min(1),
  tags: z.array(z.string().min(1)).default([]),
  draft: z.boolean().default(false),
});

export type PostFrontmatter = z.infer<typeof postFrontmatterSchema>;

export type PostMeta = {
  slug: string;
  title: string;
  /** ISO calendar date, `YYYY-MM-DD`. */
  date: string;
  summary: string;
  tags: string[];
  draft: boolean;
  readingTimeMinutes: number;
  /** Source markdown filename. */
  filename: string;
};

export type Post = PostMeta & {
  body: string;
};

/**
 * Derives the URL slug from a markdown file path, dropping the directory,
 * the `.md` extension and an optional `YYYY-MM-DD-` prefix.
 */
export function slugFromPath(path: string): string {
  const filename = path.split('/').pop() ?? path;
  return filename.replace(/\.md$/, '').replace(DATE_PREFIX, '');
}

/** Estimates reading time in whole minutes from a markdown body, with a floor of one minute. */
export function readingTimeMinutes(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/**
 * Parses a markdown file with YAML frontmatter into a validated `Post`.
 * Throws with the offending path when the frontmatter is invalid.
 */
export function parsePost(path: string, raw: string): Post {
  const parts = splitFrontmatter(raw);
  if (!parts) throw new Error(`Missing frontmatter in ${path}`);

  const parsed = postFrontmatterSchema.safeParse(parse(parts.frontmatter));

  if (!parsed.success) {
    throw new Error(`Invalid frontmatter in ${path}: ${z.prettifyError(parsed.error)}`);
  }

  const { title, date, summary, tags, draft } = parsed.data;
  const body = parts.body;
  const filename = path.split('/').pop() ?? path;

  return {
    slug: slugFromPath(path),
    title,
    date: date.toISOString().slice(0, 10),
    summary,
    tags,
    draft,
    body,
    readingTimeMinutes: readingTimeMinutes(body),
    filename,
  };
}
