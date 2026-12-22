import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

import type { Plugin } from 'vite';

import { parsePost, type Post } from '../src/modules/blog/lib/parse-post.ts';
import { PUBLIC_LOCALE_SEGMENTS } from './prerender-routes.ts';

const SITE_URL = 'https://avasconcelos.com';
const SITE_TITLE = 'Felipe Vasconcelos — Blog';
const SITE_DESCRIPTION = 'Work in progress, weekly findings, packages and ideas worth sharing.';
const HREFLANG: Record<(typeof PUBLIC_LOCALE_SEGMENTS)[number], string> = { en: 'en', pt: 'pt-BR', es: 'es' };

const escapeXml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');

/** Reads and parses every published markdown post, newest first. */
export function loadPublishedPosts(postsDir: string): Post[] {
  if (!existsSync(postsDir)) return [];

  return readdirSync(postsDir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => parsePost(file, readFileSync(join(postsDir, file), 'utf8')))
    .filter((post) => !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Builds the English RSS 2.0 feed for the published posts. */
export function buildRss(posts: Post[]): string {
  const items = posts
    .map((post) => {
      const url = `${SITE_URL}/en/blog/${post.slug}`;
      return [
        '    <item>',
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${new Date(post.date).toUTCString()}</pubDate>`,
        `      <description>${escapeXml(post.summary)}</description>`,
        ...post.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`),
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_TITLE)}</title>
    <link>${SITE_URL}/en/blog</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

type SitemapEntry = {
  /** Unprefixed path; `''` is the home page. */
  path: string;
  lastmod?: string;
};

function localizedUrl(locale: (typeof PUBLIC_LOCALE_SEGMENTS)[number], path: string): string {
  return `${SITE_URL}/${locale}${path}`;
}

/** Builds the sitemap for every locale home, blog index and post, with hreflang alternates. */
export function buildSitemap(posts: Post[]): string {
  const latest = posts[0]?.date;
  const entries: SitemapEntry[] = [{ path: '', lastmod: undefined }, { path: '/blog', lastmod: latest }, ...posts.map((post) => ({ path: `/blog/${post.slug}`, lastmod: post.date }))];

  const urls = entries
    .flatMap(({ path, lastmod }) =>
      PUBLIC_LOCALE_SEGMENTS.map((locale) => {
        const alternates = [
          ...PUBLIC_LOCALE_SEGMENTS.map((alternate) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[alternate]}" href="${localizedUrl(alternate, path)}" />`),
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${localizedUrl('en', path)}" />`,
        ].join('\n');

        return ['  <url>', `    <loc>${localizedUrl(locale, path)}</loc>`, ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []), alternates, '  </url>'].join('\n');
      }),
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

/** Emits `rss.xml` and `sitemap.xml` at build time from the published markdown posts. */
export function blogFeedPlugin(): Plugin {
  let postsDir = '';

  return {
    name: 'blog-feed',
    apply: 'build',
    applyToEnvironment(environment) {
      return environment.name === 'client';
    },
    configResolved(config) {
      postsDir = resolve(config.root, 'src/modules/blog/content/posts');
    },
    generateBundle() {
      const posts = loadPublishedPosts(postsDir);
      this.emitFile({ type: 'asset', fileName: 'rss.xml', source: buildRss(posts) });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: buildSitemap(posts) });
    },
  };
}
