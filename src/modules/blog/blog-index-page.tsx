import { useEffect, useState, type JSX } from 'react';
import { Link, useSearchParams } from 'react-router';

import { TagLink } from '@/modules/blog/components/tag-link';
import { formatPostDate } from '@/modules/blog/lib/format-post-date';
import type { PostMeta } from '@/modules/blog/lib/parse-post';
import { useLocale } from '@/shared/hooks/use-locale';
import { localizedPath } from '@/shared/i18n/locale-routes';
import { PageShell } from '@/shared/layout/page-shell';

type BlogIndexPageProps = {
  posts: PostMeta[];
  tags: string[];
};

/** Lists published posts, optionally filtered by the `tag` query parameter. */
export function BlogIndexPage({ posts: allPosts, tags }: BlogIndexPageProps): JSX.Element {
  const { locale, messages } = useLocale();
  const { blog } = messages;
  const [searchParams] = useSearchParams();
  // Static HTML is prerendered without a query string, so read `tag` after
  // hydration to avoid an initial markup mismatch on filtered deep links.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  const activeTag = hydrated ? searchParams.get('tag') : null;

  const posts = allPosts.filter((post) => !activeTag || post.tags.includes(activeTag));

  return (
    <PageShell>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{blog.title}</h1>
      <div className="from-accent via-vermillion mt-6 h-0.5 w-24 bg-linear-to-r to-transparent" />
      <p className="text-text-muted mt-6 text-base sm:text-lg">{blog.description}</p>
      <p className="text-text-muted mt-1 text-sm italic">{blog.languageNote}</p>

      {tags.length > 0 && (
        <nav aria-label={blog.tagsLabel} className="mt-8 flex flex-wrap items-center gap-2">
          {tags.map((tag) => (
            <TagLink key={tag} tag={tag} active={tag === activeTag} />
          ))}
          {activeTag && (
            <Link to={localizedPath(locale, '/blog')} className="text-text-muted hover:text-accent ml-2 text-xs underline underline-offset-4">
              {blog.clearFilter}
            </Link>
          )}
        </nav>
      )}

      {posts.length === 0 ? (
        <p className="text-text-muted mt-12">{blog.empty}</p>
      ) : (
        <ul className="mt-12 space-y-10">
          {posts.map((post) => (
            <li key={post.slug}>
              <article>
                <div className="text-text-muted flex flex-wrap items-center gap-x-2 text-sm">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <span aria-hidden="true" className="bg-accent/50 h-1 w-1 rounded-full" />
                  <span>{blog.readingTime.replace('{minutes}', String(post.readingTimeMinutes))}</span>
                  {post.draft && <span className="border-vermillion text-vermillion rounded-control border px-2 py-0.5 text-xs">{blog.draft}</span>}
                </div>
                <h2 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
                  <Link to={localizedPath(locale, `/blog/${post.slug}`)} className="hover:text-accent transition-colors duration-200">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-text-muted mt-2 leading-relaxed">{post.summary}</p>
                {post.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <TagLink key={tag} tag={tag} active={tag === activeTag} />
                    ))}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
