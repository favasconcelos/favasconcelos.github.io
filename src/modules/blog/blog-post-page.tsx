import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';

import { Markdown } from '@/modules/blog/components/markdown';
import { TagLink } from '@/modules/blog/components/tag-link';
import { formatPostDate } from '@/modules/blog/lib/format-post-date';
import type { PostMeta } from '@/modules/blog/lib/parse-post';
import { getPost, loadPostBody } from '@/modules/blog/lib/posts';
import { NotFoundPage } from '@/modules/not-found/not-found-page';
import { usePageMeta } from '@/shared/hooks/use-page-meta';
import { useLocale } from '@/shared/i18n/use-locale';
import { PageShell } from '@/shared/layout/page-shell';

export function BlogPostPage() {
  const { slug = '' } = useParams();
  const post = getPost(slug);
  const [body, setBody] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setBody(null);

    if (!post) return;

    loadPostBody(post.slug).then((text) => {
      if (!cancelled) setBody(text);
    });

    return () => {
      cancelled = true;
    };
  }, [post]);

  if (!post) return <NotFoundPage />;

  return <PostView post={post} body={body} />;
}

function PostView({ post, body }: { post: PostMeta; body: string | null }) {
  const { messages } = useLocale();
  const { blog } = messages;

  usePageMeta({ title: `${post.title} — Felipe Vasconcelos`, description: post.summary, path: `/blog/${post.slug}`, type: 'article' });

  return (
    <PageShell>
      <Link to="/blog" className="text-text-muted hover:text-accent text-sm transition-colors duration-200">
        {blog.backToPosts}
      </Link>

      <article className="mt-8" lang="en">
        <header>
          <div className="text-text-muted flex flex-wrap items-center gap-x-2 text-sm">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden="true" className="bg-accent/50 h-1 w-1 rounded-full" />
            <span>{blog.readingTime.replace('{minutes}', String(post.readingTimeMinutes))}</span>
            {post.draft && <span className="border-vermillion text-vermillion rounded-full border px-2 py-0.5 text-xs">{blog.draft}</span>}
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
        <div className="mt-6">{body === null ? null : <Markdown>{body}</Markdown>}</div>
      </article>
    </PageShell>
  );
}
