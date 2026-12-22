import type { JSX } from 'react';

import { BlogIndexPage } from '@/modules/blog/blog-index-page';
import { getPosts, getTags } from '@/modules/blog/lib/posts';
import { localeFromSegment, localizedAlternatePaths, localizedPath } from '@/shared/i18n/locale-routes';
import { getMessages } from '@/shared/i18n/messages';
import { buildPageMeta, SITE_NAME } from '@/shared/lib/page-meta';

import type { Route } from './+types/blog-index-route';

export function loader() {
  return { posts: getPosts(), tags: getTags() };
}

export function meta({ params }: Route.MetaArgs) {
  const locale = localeFromSegment(params.locale) ?? 'en';
  const { blog } = getMessages(locale);

  return buildPageMeta({
    locale,
    title: `${blog.title} — ${SITE_NAME}`,
    description: blog.description,
    path: localizedPath(locale, '/blog'),
    alternates: localizedAlternatePaths('/blog'),
  });
}

export default function BlogIndexRoute({ loaderData }: Route.ComponentProps): JSX.Element {
  return <BlogIndexPage posts={loaderData.posts} tags={loaderData.tags} />;
}
