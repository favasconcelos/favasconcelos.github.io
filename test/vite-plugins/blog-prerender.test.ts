import { describe, expect, it } from 'vitest';

import { injectMeta } from '../../vite-plugins/blog-prerender.ts';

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
});
