import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

import type { Plugin } from 'vite';

import { loadPublishedPosts } from './blog-feed.ts';

const SITE_URL = 'https://avasconcelos.com';
const SITE_NAME = 'Felipe Vasconcelos';
const BLOG_TITLE = 'Blog';
const BLOG_DESCRIPTION = 'Notes on micro-frontends, build tooling, cloud infrastructure and AI-assisted engineering.';

export type PageMeta = {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  tags?: string[];
};

const escapeHtml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const escapeAttribute = (value: string) => escapeHtml(value).replaceAll('"', '&quot;');

function replaceMeta(html: string, attribute: 'name' | 'property', key: string, content: string): string {
  return html.replace(new RegExp(`(<meta ${attribute}="${key}" content=")[^"]*(")`), `$1${escapeAttribute(content)}$2`);
}

/**
 * Injects route metadata into the built `index.html`, so crawlers and link
 * previews that do not run JavaScript still see the right head tags.
 */
export function injectMeta(html: string, meta: PageMeta): string {
  const url = `${SITE_URL}${meta.path}`;
  const type = meta.type ?? 'website';

  let out = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`).replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${escapeAttribute(url)}$2`);

  out = replaceMeta(out, 'name', 'description', meta.description);
  out = replaceMeta(out, 'property', 'og:title', meta.title);
  out = replaceMeta(out, 'property', 'og:description', meta.description);
  out = replaceMeta(out, 'property', 'og:type', type);
  out = replaceMeta(out, 'property', 'og:url', url);
  out = replaceMeta(out, 'name', 'twitter:title', meta.title);
  out = replaceMeta(out, 'name', 'twitter:description', meta.description);

  const extras =
    type === 'article'
      ? [
          ...(meta.publishedTime ? [`<meta property="article:published_time" content="${escapeAttribute(meta.publishedTime)}" />`] : []),
          ...(meta.tags ?? []).map((tag) => `<meta property="article:tag" content="${escapeAttribute(tag)}" />`),
        ]
      : [];

  if (extras.length === 0) return out;
  return out.replace('</head>', `    ${extras.join('\n    ')}\n  </head>`);
}

/** Emits static blog and post HTML with injected metadata alongside the SPA entry. */
export function blogPrerenderPlugin(): Plugin {
  let postsDir = '';
  let outDir = '';

  return {
    name: 'blog-prerender',
    apply: 'build',
    configResolved(config) {
      postsDir = resolve(config.root, 'src/modules/blog/content/posts');
      outDir = resolve(config.root, config.build.outDir);
    },
    writeBundle() {
      const indexPath = join(outDir, 'index.html');
      if (!existsSync(indexPath)) return;

      const template = readFileSync(indexPath, 'utf8');
      const posts = loadPublishedPosts(postsDir);

      writeFileSync(join(outDir, 'blog.html'), injectMeta(template, { title: `${BLOG_TITLE} — ${SITE_NAME}`, description: BLOG_DESCRIPTION, path: '/blog' }));

      for (const post of posts) {
        const file = join(outDir, 'blog', `${post.slug}.html`);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(
          file,
          injectMeta(template, {
            title: `${post.title} — ${SITE_NAME}`,
            description: post.summary,
            path: `/blog/${post.slug}`,
            type: 'article',
            publishedTime: `${post.date}T00:00:00Z`,
            tags: post.tags,
          }),
        );
      }
    },
  };
}
