import { createFileRoute } from '@tanstack/react-router';

import { BlogIndexPage } from '@/modules/blog/blog-index-page';
import { getPosts, getTags } from '@/modules/blog/lib/posts';
import { localeFromPublicSegment } from '@/shared/i18n/locale-routes';
import { getMessages } from '@/shared/i18n/messages';
import { SITE_NAME, buildPageHead } from '@/shared/seo/page-head';

type BlogSearch = {
  tag?: string;
};

export const Route = createFileRoute('/$locale/blog/')({
  loader: () => ({ posts: getPosts(), tags: getTags() }),
  validateSearch: (search: Record<string, unknown>): BlogSearch => {
    const tag = typeof search.tag === 'string' && search.tag.length > 0 ? search.tag : undefined;
    return tag ? { tag } : {};
  },
  head: ({ params }) => {
    const locale = localeFromPublicSegment(params.locale) ?? 'en';
    const { blog } = getMessages(locale);
    return buildPageHead({
      locale,
      path: '/blog',
      title: `${blog.title} — ${SITE_NAME}`,
      description: blog.description,
    });
  },
  component: BlogIndexRoute,
});

function BlogIndexRoute() {
  const { posts, tags } = Route.useLoaderData();
  const { tag } = Route.useSearch();
  const visible = tag ? posts.filter((post) => post.tags.includes(tag)) : posts;

  return <BlogIndexPage posts={visible} tags={tags} activeTag={tag} />;
}
