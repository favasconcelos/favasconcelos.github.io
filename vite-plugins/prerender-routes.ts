import { SUPPORTED_LOCALES } from '../src/shared/i18n/types.ts';

export type PrerenderPage = {
  path: string;
  prerender?: {
    outputPath?: string;
  };
};

/** Builds the full static page list: every locale home, blog index, post and the 404 page. */
export function buildPrerenderPages(posts: Array<{ slug: string }>): PrerenderPage[] {
  const pages: PrerenderPage[] = [];

  for (const locale of SUPPORTED_LOCALES) {
    pages.push({ path: `/${locale}` }, { path: `/${locale}/blog` });
    for (const post of posts) pages.push({ path: `/${locale}/blog/${post.slug}` });
  }

  pages.push({ path: '/404', prerender: { outputPath: '/404.html' } });

  return pages;
}
