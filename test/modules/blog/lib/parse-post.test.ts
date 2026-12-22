import { describe, expect, it } from 'vitest';

import { parsePost, readingTimeMinutes, slugFromPath } from '@/modules/blog/lib/parse-post';

const withFrontmatter = (body: string, frontmatter: string) => `---\n${frontmatter}\n---\n${body}`;

const minimalFrontmatter = 'title: A post\ndate: 2026-01-01\nsummary: A summary.';

describe('slugFromPath', () => {
  it('drops the directory, extension and date prefix', () => {
    expect(slugFromPath('/posts/2026-11-04-hello-world.md')).toBe('hello-world');
  });

  it('keeps a filename without a date prefix', () => {
    expect(slugFromPath('hello-world.md')).toBe('hello-world');
  });
});

describe('parsePost', () => {
  it('parses frontmatter, body and metadata', () => {
    const raw = withFrontmatter('First paragraph.\n', "title: 'Hello: world'\ndate: 2026-11-04\nsummary: A short summary.\ntags: [weekly, tooling]\ndraft: true");
    const post = parsePost('2026-11-04-hello-world.md', raw);

    expect(post.slug).toBe('hello-world');
    expect(post.filename).toBe('2026-11-04-hello-world.md');
    expect(post.title).toBe('Hello: world');
    expect(post.date).toBe('2026-11-04');
    expect(post.summary).toBe('A short summary.');
    expect(post.tags).toEqual(['weekly', 'tooling']);
    expect(post.draft).toBe(true);
    expect(post.body).toBe('First paragraph.\n');
  });

  it('defaults tags to an empty list and draft to false', () => {
    const post = parsePost('2026-01-01-a-post.md', withFrontmatter('Body.\n', minimalFrontmatter));

    expect(post.tags).toEqual([]);
    expect(post.draft).toBe(false);
  });

  it('rounds reading time directly from a markdown body', () => {
    expect(readingTimeMinutes('word '.repeat(400))).toBe(2);
    expect(readingTimeMinutes('Short.')).toBe(1);
  });

  it('rounds the reading time from the body', () => {
    const body = `${'word '.repeat(400).trim()}\n`;
    const post = parsePost('2026-01-01-a-post.md', withFrontmatter(body, minimalFrontmatter));

    expect(post.readingTimeMinutes).toBe(2);
  });

  it('keeps a minimum reading time of one minute', () => {
    const post = parsePost('2026-01-01-a-post.md', withFrontmatter('Short.\n', minimalFrontmatter));

    expect(post.readingTimeMinutes).toBe(1);
  });

  it('accepts CRLF line endings', () => {
    const raw = ['---', 'title: CRLF', 'date: 2026-01-02', 'summary: Windows', '---', '', 'Body'].join('\r\n');
    const post = parsePost('2026-01-02-crlf.md', raw);

    expect(post.slug).toBe('crlf');
    expect(post.date).toBe('2026-01-02');
  });

  it('throws when frontmatter is missing', () => {
    expect(() => parsePost('missing.md', '# No frontmatter\n')).toThrow('Missing frontmatter in missing.md');
  });

  it('throws when frontmatter is invalid', () => {
    expect(() => parsePost('bad.md', withFrontmatter('Body.\n', 'title: ""\ndate: 2026-01-01\nsummary: A summary.'))).toThrow(/^Invalid frontmatter in bad\.md: /);
  });
});
