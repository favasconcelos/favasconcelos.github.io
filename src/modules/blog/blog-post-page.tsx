import { useEffect, type JSX } from 'react';
import { Link, useParams } from 'react-router';

import { BlogPostBodyLoading } from '@/modules/blog/components/blog-post-body-loading';
import { Markdown } from '@/modules/blog/components/markdown';
import { TagLink } from '@/modules/blog/components/tag-link';
import { usePostBody } from '@/modules/blog/hooks/use-post-body';
import { formatPostDate } from '@/modules/blog/lib/format-post-date';
import type { PostMeta } from '@/modules/blog/lib/parse-post';
import { getPost } from '@/modules/blog/lib/posts';
import { NotFoundPage } from '@/modules/not-found/not-found-page';
import { FrevoRule } from '@/shared/components/frevo-rule';
import { useLocale } from '@/shared/hooks/use-locale';
import { PageShell } from '@/shared/layout/page-shell';
import { trackPostView } from '@/shared/lib/telemetry';

/** Renders a single post, or the not-found page when the slug is unknown. */
export function BlogPostPage(): JSX.Element {
  const { slug = '' } = useParams();
  const post = getPost(slug);
  const { data: body } = usePostBody(post?.slug);

  if (!post) return <NotFoundPage />;

  return <PostView post={post} body={body ?? null} />;
}

function PostView({ post, body }: { post: PostMeta; body: string | null }) {
  const { messages } = useLocale();
  const { blog } = messages;

  useEffect(() => {
    trackPostView(post.slug, post.readingTimeMinutes);
  }, [post.slug, post.readingTimeMinutes]);

  return (
    <PageShell meta={{ title: `${post.title} — Felipe Vasconcelos`, description: post.summary, path: `/blog/${post.slug}`, type: 'article' }}>
      <Link to="/blog" className="text-text-muted hover:text-accent text-sm transition-colors duration-200">
        {blog.backToPosts}
      </Link>

      <article className="mt-8" lang="en">
        <header>
          <div className="text-text-muted flex flex-wrap items-center gap-x-2 font-mono text-xs tracking-wide">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden="true" className="bg-accent/50 h-1 w-1 rounded-full" />
            <span>{blog.readingTime.replace('{minutes}', String(post.readingTimeMinutes))}</span>
            {post.draft && <span className="border-vermillion text-vermillion rounded-control border px-2 py-0.5 text-xs">{blog.draft}</span>}
          </div>
          <h1 className="font-display mt-3 text-4xl leading-[1.03] font-normal tracking-[-0.02em] sm:text-5xl md:text-6xl">{post.title}</h1>
          <FrevoRule className="mt-6 h-0.5 w-24" />
          {post.tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <TagLink key={tag} tag={tag} />
              ))}
            </div>
          )}
        </header>
        <div className="mt-6">{body === null ? <BlogPostBodyLoading label={blog.loadingBody} /> : <Markdown>{body}</Markdown>}</div>
      </article>
    </PageShell>
  );
}
