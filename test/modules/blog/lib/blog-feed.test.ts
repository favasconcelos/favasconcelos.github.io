import { describe, expect, it } from 'vitest';

import { buildRss, buildSitemap } from '@/modules/blog/lib/blog-feed';
import type { PostMeta } from '@/modules/blog/lib/parse-post';

function makePost(overrides: Partial<PostMeta> = {}): PostMeta {
  return {
    slug: 'a-post',
    title: 'A post',
    date: '2026-01-01',
    summary: 'A summary.',
    tags: [],
    draft: false,
    readingTimeMinutes: 1,
    filename: '2026-01-01-a-post.md',
    ...overrides,
  };
}

describe('buildRss', () => {
  it('writes localized English links, tags and escaped text', () => {
    const rss = buildRss([makePost({ slug: 'tom-jerry', title: 'Tom & Jerry <3 "quoted"', summary: "It's a summary & more", tags: ['a&b'] })]);

    expect(rss).toContain('<link>https://avasconcelos.com/en/blog</link>');
    expect(rss).toContain('<link>https://avasconcelos.com/en/blog/tom-jerry</link>');
    expect(rss).toContain('<guid isPermaLink="true">https://avasconcelos.com/en/blog/tom-jerry</guid>');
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
  it('includes every locale with hreflang alternates for home, blog and posts', () => {
    const sitemap = buildSitemap([makePost({ slug: 'foo', date: '2026-02-01' }), makePost({ slug: 'bar', date: '2026-01-01' })]);

    expect(sitemap).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    for (const path of ['/en', '/pt', '/es', '/en/blog', '/pt/blog', '/es/blog', '/en/blog/foo', '/pt/blog/foo', '/es/blog/foo', '/en/blog/bar']) {
      expect(sitemap).toContain(`<loc>https://avasconcelos.com${path}</loc>`);
    }
    expect(sitemap).toContain('<loc>https://avasconcelos.com/en/blog</loc>\n    <lastmod>2026-02-01</lastmod>');
    expect(sitemap).toContain('<xhtml:link rel="alternate" hreflang="pt-BR" href="https://avasconcelos.com/pt/blog/foo" />');
    expect(sitemap).toContain('<xhtml:link rel="alternate" hreflang="x-default" href="https://avasconcelos.com/en/blog/foo" />');
    expect(sitemap).not.toContain('undefined');
  });

  it('omits lastmod when there are no posts', () => {
    const sitemap = buildSitemap([]);

    expect(sitemap).toContain('<loc>https://avasconcelos.com/en/blog</loc>');
    expect(sitemap).not.toContain('<lastmod>');
  });
});
