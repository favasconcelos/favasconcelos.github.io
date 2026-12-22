import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

import type { Plugin } from 'vite';

import { parsePost, type Post } from '../src/modules/blog/lib/parse-post.ts';
import { localizedPath } from '../src/shared/i18n/locale-routes.ts';
import { HTML_LANG, SUPPORTED_LOCALES, type Locale } from '../src/shared/i18n/types.ts';

const SITE_URL = 'https://avasconcelos.com';
const SITE_TITLE = 'Felipe Vasconcelos — Blog';
const SITE_DESCRIPTION = 'Work in progress, weekly findings, packages and ideas worth sharing.';

const escapeXml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');

function localizedUrl(locale: Locale, path = ''): string {
  return `${SITE_URL}${localizedPath(locale, path)}`;
}

/** Reads and parses every published markdown post, newest first. */
export function loadPublishedPosts(postsDir: string): Post[] {
  if (!existsSync(postsDir)) return [];

  return readdirSync(postsDir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => parsePost(file, readFileSync(join(postsDir, file), 'utf8')))
    .filter((post) => !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Builds the English RSS 2.0 feed with localized alternate links for the published posts. */
export function buildRss(posts: Post[]): string {
  const items = posts
    .map((post) => {
      const url = localizedUrl('en', `/blog/${post.slug}`);
      const alternates = SUPPORTED_LOCALES.map((locale) => `      <atom:link rel="alternate" type="text/html" hreflang="${HTML_LANG[locale]}" href="${localizedUrl(locale, `/blog/${post.slug}`)}" />`);
      return [
        '    <item>',
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${new Date(post.date).toUTCString()}</pubDate>`,
        `      <description>${escapeXml(post.summary)}</description>`,
        ...post.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`),
        ...alternates,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_TITLE)}</title>
    <link>${localizedUrl('en', '/blog')}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

function alternateLinks(path: string): string {
  return [
    ...SUPPORTED_LOCALES.map((locale) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[locale]}" href="${escapeXml(localizedUrl(locale, path))}" />`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(localizedUrl('en', path))}" />`,
  ].join('\n');
}

/** Builds the sitemap for every locale's home, blog index and published posts, with hreflang alternates. */
export function buildSitemap(posts: Post[]): string {
  const latest = posts[0]?.date;
  const urls: string[] = [];

  const addLocalized = (path: string, lastmod?: string) => {
    for (const locale of SUPPORTED_LOCALES) {
      urls.push(`  <url>\n    <loc>${escapeXml(localizedUrl(locale, path))}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n${alternateLinks(path)}\n  </url>`);
    }
  };

  addLocalized('');
  addLocalized('/blog', latest);
  for (const post of posts) {
    addLocalized(`/blog/${post.slug}`, post.date);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

/** Emits `rss.xml` and `sitemap.xml` at build time from the published markdown posts. */
export function blogFeedPlugin(): Plugin {
  let postsDir = '';

  return {
    name: 'blog-feed',
    apply: 'build',
    configResolved(config) {
      postsDir = resolve(config.root, 'src/modules/blog/content/posts');
    },
    generateBundle() {
      if (this.environment && this.environment.name !== 'client') return;

      const posts = loadPublishedPosts(postsDir);
      this.emitFile({ type: 'asset', fileName: 'rss.xml', source: buildRss(posts) });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: buildSitemap(posts) });
    },
  };
}
