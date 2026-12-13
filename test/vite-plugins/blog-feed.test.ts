import { describe, expect, it } from 'vitest';

import { type Post } from '@/modules/blog/lib/parse-post';

import { buildRss, buildSitemap } from '../../vite-plugins/blog-feed.ts';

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

describe('buildRss', () => {
  it('writes absolute links, tags and escaped text', () => {
    const rss = buildRss([makePost({ slug: 'tom-jerry', title: 'Tom & Jerry <3 "quoted"', summary: "It's a summary & more", tags: ['a&b'] })]);

    expect(rss).toContain('<link>https://avasconcelos.com/blog/tom-jerry</link>');
    expect(rss).toContain('<title>Tom &amp; Jerry &lt;3 &quot;quoted&quot;</title>');
    expect(rss).toContain('<description>It&apos;s a summary &amp; more</description>');
    expect(rss).toContain('<category>a&amp;b</category>');
    expect(rss).toContain('<pubDate>Thu, 01 Jan 2026 00:00:00 GMT</pubDate>');
    expect(rss).not.toContain('&amp;amp;');
  });

  it('still produces a valid channel without posts', () => {
    const rss = buildRss([]);

    expect(rss).toContain('<channel>');
    expect(rss).toContain('<link>https://avasconcelos.com/blog</link>');
    expect(rss).not.toContain('<item>');
  });
});

describe('buildSitemap', () => {
  it('includes the home, blog index and every post', () => {
    const sitemap = buildSitemap([makePost({ slug: 'foo', date: '2026-02-01' }), makePost({ slug: 'bar', date: '2026-01-01' })]);

    expect(sitemap).toContain('<loc>https://avasconcelos.com/</loc>');
    expect(sitemap).toContain('<loc>https://avasconcelos.com/blog</loc>\n    <lastmod>2026-02-01</lastmod>');
    expect(sitemap).toContain('<loc>https://avasconcelos.com/blog/foo</loc>');
    expect(sitemap).toContain('<loc>https://avasconcelos.com/blog/bar</loc>');
    expect(sitemap).not.toContain('undefined');
  });

  it('omits the blog lastmod when there are no posts', () => {
    const sitemap = buildSitemap([]);

    expect(sitemap).toContain('<loc>https://avasconcelos.com/blog</loc>');
    expect(sitemap).not.toContain('<lastmod>');
  });
});
