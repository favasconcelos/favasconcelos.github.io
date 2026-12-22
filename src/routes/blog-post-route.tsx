import type { JSX } from 'react';

import { BlogPostPage } from '@/modules/blog/blog-post-page';
import { loadPostBody, getPost } from '@/modules/blog/lib/posts';
import { NotFoundPage } from '@/modules/not-found/not-found-page';
import { localeFromSegment, localizedAlternatePaths, localizedPath } from '@/shared/i18n/locale-routes';
import { getMessages } from '@/shared/i18n/messages';
import { buildPageMeta, SITE_NAME } from '@/shared/lib/page-meta';

import type { Route } from './+types/blog-post-route';

export async function loader({ params }: Route.LoaderArgs) {
  const post = getPost(params.slug);

  if (!post) {
    return { post: null, body: null };
  }

  return { post, body: await loadPostBody(post.slug) };
}

export function meta({ params, loaderData }: Route.MetaArgs) {
  const locale = localeFromSegment(params.locale) ?? 'en';
  const { blog } = getMessages(locale);

  if (!loaderData?.post) {
    return buildPageMeta({
      locale,
      title: `${blog.notFoundTitle} — ${SITE_NAME}`,
      description: blog.notFoundText,
      path: localizedPath(locale, '/404'),
      noindex: true,
    });
  }

  const { post } = loaderData;

  return buildPageMeta({
    locale,
    title: `${post.title} — ${SITE_NAME}`,
    description: post.summary,
    path: localizedPath(locale, `/blog/${post.slug}`),
    type: 'article',
    article: { publishedTime: `${post.date}T00:00:00Z`, tags: post.tags },
    alternates: localizedAlternatePaths(`/blog/${post.slug}`),
  });
}

export default function BlogPostRoute({ loaderData }: Route.ComponentProps): JSX.Element {
  if (!loaderData.post) return <NotFoundPage />;

  return <BlogPostPage post={loaderData.post} body={loaderData.body ?? ''} />;
}
