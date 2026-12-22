import type { PostMeta } from '@/modules/blog/lib/parse-post';
import { SITE_NAME, SITE_URL } from '@/shared/config/site';
import { alternatePaths, localizedPath } from '@/shared/i18n/paths';
import { SUPPORTED_LOCALES } from '@/shared/i18n/types';

const SITE_TITLE = `${SITE_NAME} — Blog`;
const SITE_DESCRIPTION = 'Work in progress, weekly findings, packages and ideas worth sharing.';
const EN_BLOG_PATH = localizedPath('en', '/blog');

const escapeXml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');

/** Builds the RSS 2.0 feed for the published posts, pointing at English locale URLs. */
export function buildRss(posts: PostMeta[]): string {
  const items = posts
    .map((post) => {
      const url = `${SITE_URL}${localizedPath('en', `/blog/${post.slug}`)}`;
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
    <link>${SITE_URL}${EN_BLOG_PATH}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

/** Builds the localized sitemap with hreflang alternates for every public route. */
export function buildSitemap(posts: PostMeta[]): string {
  const latest = posts[0]?.date;
  const routes: Array<{ routePath: string; lastmod?: string }> = [
    { routePath: '/' },
    { routePath: '/blog', lastmod: latest },
    ...posts.map((post) => ({ routePath: `/blog/${post.slug}`, lastmod: post.date })),
  ];

  const urls = routes
    .flatMap(({ routePath, lastmod }) => {
      const alternates = alternatePaths(routePath);
      const links = [
        ...alternates.map(({ hreflang, path }) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${SITE_URL}${path}" />`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${localizedPath('en', routePath)}" />`,
      ].join('\n');

      return SUPPORTED_LOCALES.map((locale) => {
        const loc = `${SITE_URL}${localizedPath(locale, routePath)}`;
        return `  <url>\n    <loc>${loc}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n${links}\n  </url>`;
      });
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}
