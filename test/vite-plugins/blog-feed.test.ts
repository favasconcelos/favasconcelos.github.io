import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it, vi } from 'vitest';

import { type Post } from '@/modules/blog/lib/parse-post';

import { buildRss, buildSitemap, blogFeedPlugin, loadPublishedPosts } from '../../vite-plugins/blog-feed.ts';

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
    filename: 'a-post.md',
    ...overrides,
  };
}

const POST_FILE = ['---', 'title: Hello', 'date: 2026-11-04', 'summary: A summary.', 'tags: [meta]', 'draft: false', '---', '', 'Body.'].join('\n');

function createPostsRoot() {
  const root = mkdtempSync(join(tmpdir(), 'blog-feed-'));
  const postsDir = join(root, 'src/modules/blog/content/posts');
  mkdirSync(postsDir, { recursive: true });
  writeFileSync(join(postsDir, '2026-11-04-hello.md'), POST_FILE);
  return root;
}

function postFile(title: string, date: string) {
  return ['---', `title: ${title}`, `date: ${date}`, 'summary: A summary.', '---', '', 'Body.'].join('\n');
}

function runGenerateBundle(plugin: ReturnType<typeof blogFeedPlugin>, root: string) {
  const configResolved = plugin.configResolved as unknown as (config: { root: string }) => void;
  const emitFile = vi.fn();
  const generateBundle = plugin.generateBundle as unknown as (this: { emitFile: typeof emitFile }) => void;

  configResolved.call(plugin, { root });
  generateBundle.call({ emitFile });

  return emitFile;
}

describe('loadPublishedPosts', () => {
  it('returns no posts when the directory does not exist', () => {
    expect(loadPublishedPosts(join(tmpdir(), 'blog-feed-missing'))).toEqual([]);
  });

  it('sorts published posts newest first', () => {
    const root = mkdtempSync(join(tmpdir(), 'blog-feed-sort-'));
    const postsDir = join(root, 'posts');

    mkdirSync(postsDir, { recursive: true });
    writeFileSync(join(postsDir, '2026-01-01-old.md'), postFile('Old', '2026-01-01'));
    writeFileSync(join(postsDir, '2026-03-01-new.md'), postFile('New', '2026-03-01'));

    try {
      expect(loadPublishedPosts(postsDir).map((post) => post.slug)).toEqual(['new', 'old']);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

describe('buildRss', () => {
  it('writes absolute English locale links, tags and escaped text', () => {
    const rss = buildRss([makePost({ slug: 'tom-jerry', title: 'Tom & Jerry <3 "quoted"', summary: "It's a summary & more", tags: ['a&b'] })]);

    expect(rss).toContain('<link>https://avasconcelos.com/en/blog/tom-jerry</link>');
    expect(rss).toContain('<title>Tom &amp; Jerry &lt;3 &quot;quoted&quot;</title>');
    expect(rss).toContain('<description>It&apos;s a summary &amp; more</description>');
    expect(rss).toContain('<category>a&amp;b</category>');
    expect(rss).toContain('<pubDate>Thu, 01 Jan 2026 00:00:00 GMT</pubDate>');
    expect(rss).not.toContain('&amp;amp;');
  });

  it('still produces a valid channel without posts', () => {
    const rss = buildRss([]);

    expect(rss).toContain('<channel>');
    expect(rss).toContain('<link>https://avasconcelos.com/en/blog</link>');
    expect(rss).not.toContain('<item>');
  });
});

describe('buildSitemap', () => {
  it('includes every locale home, blog index and post with hreflang alternates', () => {
    const sitemap = buildSitemap([makePost({ slug: 'foo', date: '2026-02-01' }), makePost({ slug: 'bar', date: '2026-01-01' })]);

    expect(sitemap).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    expect(sitemap).toContain('<loc>https://avasconcelos.com/en</loc>');
    expect(sitemap).toContain('<loc>https://avasconcelos.com/br</loc>');
    expect(sitemap).toContain('<loc>https://avasconcelos.com/es</loc>');
    expect(sitemap).toContain('<loc>https://avasconcelos.com/en/blog</loc>\n    <lastmod>2026-02-01</lastmod>');
    expect(sitemap).toContain('<loc>https://avasconcelos.com/br/blog/foo</loc>');
    expect(sitemap).toContain('<loc>https://avasconcelos.com/es/blog/bar</loc>');
    expect(sitemap).toContain('<xhtml:link rel="alternate" hreflang="pt-BR" href="https://avasconcelos.com/br/blog/foo" />');
    expect(sitemap).toContain('<xhtml:link rel="alternate" hreflang="x-default" href="https://avasconcelos.com/en/blog/foo" />');
    expect(sitemap).not.toContain('undefined');
    expect(sitemap).not.toContain('https://avasconcelos.com/blog');
  });

  it('omits the blog lastmod when there are no posts', () => {
    const sitemap = buildSitemap([]);

    expect(sitemap).toContain('<loc>https://avasconcelos.com/en/blog</loc>');
    expect(sitemap).not.toContain('<lastmod>');
  });
});

describe('blogFeedPlugin', () => {
  it('emits the RSS feed and sitemap from the configured posts directory', () => {
    const root = createPostsRoot();

    try {
      const emitFile = runGenerateBundle(blogFeedPlugin(), root);

      expect(emitFile).toHaveBeenCalledTimes(2);
      expect(emitFile).toHaveBeenNthCalledWith(1, expect.objectContaining({ type: 'asset', fileName: 'rss.xml', source: expect.stringContaining('<title>Hello</title>') }));
      expect(emitFile).toHaveBeenNthCalledWith(
        2,
        expect.objectContaining({ type: 'asset', fileName: 'sitemap.xml', source: expect.stringContaining('<loc>https://avasconcelos.com/en/blog/hello</loc>') }),
      );
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it('emits an empty feed when the posts directory is missing', () => {
    const root = mkdtempSync(join(tmpdir(), 'blog-feed-empty-'));

    try {
      const emitFile = runGenerateBundle(blogFeedPlugin(), root);

      expect(emitFile).toHaveBeenCalledWith(expect.objectContaining({ fileName: 'rss.xml', source: expect.not.stringContaining('<item>') }));
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it('only runs for the client environment', () => {
    const plugin = blogFeedPlugin();
    const applyToEnvironment = plugin.applyToEnvironment as unknown as (environment: { name: string }) => boolean;

    expect(applyToEnvironment.call(plugin, { name: 'client' })).toBe(true);
    expect(applyToEnvironment.call(plugin, { name: 'ssr' })).toBe(false);
  });
});
