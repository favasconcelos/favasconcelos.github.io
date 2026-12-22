import { Link } from '@tanstack/react-router';
import { useEffect, type JSX } from 'react';

import { BlogPostBodyLoading } from '@/modules/blog/components/blog-post-body-loading';
import { Markdown } from '@/modules/blog/components/markdown';
import { TagLink } from '@/modules/blog/components/tag-link';
import { usePostBody } from '@/modules/blog/hooks/use-post-body';
import { formatPostDate } from '@/modules/blog/lib/format-post-date';
import type { PostMeta } from '@/modules/blog/lib/parse-post';
import { useLocale } from '@/shared/hooks/use-locale';
import { publicSegmentFromLocale } from '@/shared/i18n/locale-routes';
import { PageShell } from '@/shared/layout/page-shell';
import { trackPostView } from '@/shared/lib/telemetry';

type BlogPostPageProps = {
  post: PostMeta;
  /** Body loaded by the route loader; also seeds the query cache on first render. */
  body?: string;
};

/** Renders a single post from route loader data. */
export function BlogPostPage({ post, body }: BlogPostPageProps): JSX.Element {
  const { locale, messages } = useLocale();
  const { blog } = messages;
  const segment = publicSegmentFromLocale(locale);
  const { data } = usePostBody(post.slug, body);
  const resolvedBody = data ?? null;

  useEffect(() => {
    trackPostView(post.slug, post.readingTimeMinutes);
  }, [post.slug, post.readingTimeMinutes]);

  return (
    <PageShell>
      <Link to="/$locale/blog" params={{ locale: segment }} className="text-text-muted hover:text-accent text-sm transition-colors duration-200">
        {blog.backToPosts}
      </Link>

      <article className="mt-8" lang="en">
        <header>
          <div className="text-text-muted flex flex-wrap items-center gap-x-2 text-sm">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden="true" className="bg-accent/50 h-1 w-1 rounded-full" />
            <span>{blog.readingTime.replace('{minutes}', String(post.readingTimeMinutes))}</span>
            {post.draft && <span className="border-vermillion text-vermillion rounded-control border px-2 py-0.5 text-xs">{blog.draft}</span>}
          </div>
          <h1 className="mt-2 text-3xl leading-[1.15] font-bold tracking-tight sm:text-4xl md:text-5xl">{post.title}</h1>
          <div className="from-accent via-vermillion mt-6 h-0.5 w-24 bg-linear-to-r to-transparent" />
          {post.tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <TagLink key={tag} tag={tag} />
              ))}
            </div>
          )}
        </header>
        <div className="mt-6">{resolvedBody === null ? <BlogPostBodyLoading label={blog.loadingBody} /> : <Markdown>{resolvedBody}</Markdown>}</div>
      </article>
    </PageShell>
  );
}
