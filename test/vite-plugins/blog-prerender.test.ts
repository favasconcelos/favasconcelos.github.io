import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { blogPrerenderPlugin, injectMeta } from '../../vite-plugins/blog-prerender.ts';

const TEMPLATE = `<!doctype html>
<html lang="en">
  <head>
    <title>Felipe Vasconcelos</title>
    <meta name="description" content="Old description." />
    <link rel="canonical" href="https://avasconcelos.com/" />
    <meta property="og:title" content="Old title" />
    <meta property="og:description" content="Old description." />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://avasconcelos.com/" />
    <meta name="twitter:title" content="Old title" />
    <meta name="twitter:description" content="Old description." />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/assets/index.js"></script>
  </body>
</html>`;

describe('injectMeta', () => {
  it('writes title, descriptions, URLs and the canonical for a post', () => {
    const html = injectMeta(TEMPLATE, {
      title: 'Tom & Jerry',
      description: 'A "summary" & more',
      path: '/blog/tom-jerry',
      type: 'article',
      publishedTime: '2026-12-13T00:00:00Z',
      tags: ['a&b'],
    });

    expect(html).toContain('<title>Tom &amp; Jerry</title>');
    expect(html).toContain('<meta name="description" content="A &quot;summary&quot; &amp; more" />');
    expect(html).toContain('<meta property="og:title" content="Tom &amp; Jerry" />');
    expect(html).toContain('<meta property="og:type" content="article" />');
    expect(html).toContain('<meta property="og:url" content="https://avasconcelos.com/blog/tom-jerry" />');
    expect(html).toContain('<meta name="twitter:title" content="Tom &amp; Jerry" />');
    expect(html).toContain('<link rel="canonical" href="https://avasconcelos.com/blog/tom-jerry" />');
    expect(html).toContain('<meta property="article:published_time" content="2026-12-13T00:00:00Z" />');
    expect(html).toContain('<meta property="article:tag" content="a&amp;b" />');
  });

  it('keeps the app shell intact', () => {
    const html = injectMeta(TEMPLATE, { title: 'Blog', description: 'Posts.', path: '/blog' });

    expect(html).toContain('<div id="root"></div>');
    expect(html).toContain('<script type="module" src="/assets/index.js"></script>');
  });

  it('does not add article tags to non-article pages', () => {
    const html = injectMeta(TEMPLATE, { title: 'Blog', description: 'Posts.', path: '/blog' });

    expect(html).toContain('<meta property="og:type" content="website" />');
    expect(html).not.toContain('article:published_time');
  });

  it('omits article extras when optional metadata is absent', () => {
    const html = injectMeta(TEMPLATE, { title: 'Post', description: 'Post.', path: '/blog/post', type: 'article' });

    expect(html).toContain('<meta property="og:type" content="article" />');
    expect(html).not.toContain('article:published_time');
    expect(html).not.toContain('article:tag');
  });
});

describe('blogPrerenderPlugin', () => {
  it('writes the blog index and every post from the built template', () => {
    const root = mkdtempSync(join(tmpdir(), 'blog-prerender-'));
    const postsDir = join(root, 'src/modules/blog/content/posts');
    const outDir = join(root, 'dist');

    mkdirSync(postsDir, { recursive: true });
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(postsDir, '2026-11-04-hello.md'), ['---', 'title: Hello', 'date: 2026-11-04', 'summary: A summary.', 'tags: [meta]', 'draft: false', '---', '', 'Body.'].join('\n'));
    writeFileSync(join(outDir, 'index.html'), TEMPLATE);

    try {
      const plugin = blogPrerenderPlugin();
      const configResolved = plugin.configResolved as unknown as (config: { root: string; build: { outDir: string } }) => void;
      const writeBundle = plugin.writeBundle as unknown as () => void;

      configResolved.call(plugin, { root, build: { outDir: 'dist' } });
      writeBundle.call(plugin);

      const blog = readFileSync(join(outDir, 'blog.html'), 'utf8');
      expect(blog).toContain('<title>Blog — Felipe Vasconcelos</title>');
      expect(blog).toContain('<link rel="canonical" href="https://avasconcelos.com/blog" />');

      const post = readFileSync(join(outDir, 'blog', 'hello.html'), 'utf8');
      expect(post).toContain('<title>Hello — Felipe Vasconcelos</title>');
      expect(post).toContain('<meta property="og:type" content="article" />');
      expect(post).toContain('<meta property="article:published_time" content="2026-11-04T00:00:00Z" />');
      expect(post).toContain('<meta property="article:tag" content="meta" />');
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it('does nothing when the built index is missing', () => {
    const root = mkdtempSync(join(tmpdir(), 'blog-prerender-missing-'));
    const outDir = join(root, 'dist');

    mkdirSync(outDir, { recursive: true });

    try {
      const plugin = blogPrerenderPlugin();
      const configResolved = plugin.configResolved as unknown as (config: { root: string; build: { outDir: string } }) => void;
      const writeBundle = plugin.writeBundle as unknown as () => void;

      configResolved.call(plugin, { root, build: { outDir: 'dist' } });
      writeBundle.call(plugin);

      expect(existsSync(join(outDir, 'blog.html'))).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
