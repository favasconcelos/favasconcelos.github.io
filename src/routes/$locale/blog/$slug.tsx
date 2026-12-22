import { createFileRoute, notFound } from '@tanstack/react-router';

import { BlogPostPage } from '@/modules/blog/blog-post-page';
import { BlogIndexLoading } from '@/modules/blog/components/blog-index-loading';
import { postQueries } from '@/modules/blog/lib/post-queries';
import { getPost } from '@/modules/blog/lib/posts';
import { localeFromPublicSegment } from '@/shared/i18n/locale-routes';
import { SITE_NAME, buildPageHead } from '@/shared/seo/page-head';

export const Route = createFileRoute('/$locale/blog/$slug')({
  loader: async ({ params, context }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    const body = await context.queryClient.ensureQueryData(postQueries.bodyOptions(post.slug));
    return { post, body };
  },
  head: ({ params, loaderData }) => {
    const locale = localeFromPublicSegment(params.locale) ?? 'en';
    if (!loaderData) return buildPageHead({ locale, path: `/blog/${params.slug}` });
    const { post } = loaderData;
    return buildPageHead({
      locale,
      path: `/blog/${post.slug}`,
      title: `${post.title} — ${SITE_NAME}`,
      description: post.summary,
      type: 'article',
      publishedTime: `${post.date}T00:00:00Z`,
      tags: post.tags,
    });
  },
  pendingComponent: BlogIndexLoading,
  component: BlogPostRoute,
});

function BlogPostRoute() {
  const { post, body } = Route.useLoaderData();

  return <BlogPostPage post={post} body={body} />;
}
