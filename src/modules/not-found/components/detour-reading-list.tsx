import { Link } from '@tanstack/react-router';
import { useId, type JSX } from 'react';

import { TagLink } from '@/modules/blog/components/tag-link';
import { formatPostDate } from '@/modules/blog/lib/format-post-date';
import type { DetourPost, DetourPostKind } from '@/modules/not-found/lib/pick-detour-posts';
import { useLocale } from '@/shared/hooks/use-locale';

type DetourReadingListProps = {
  entries: DetourPost[];
};

const KICKER_KEYS: Record<DetourPostKind, 'latest' | 'sameShelf' | 'firstNote'> = {
  latest: 'latest',
  sameShelf: 'sameShelf',
  firstNote: 'firstNote',
};

/** “While you’re here” shelf of real posts for the 404 page. */
export function DetourReadingList({ entries }: DetourReadingListProps): JSX.Element {
  const { locale, messages } = useLocale();
  const { shelf } = messages.notFound;
  const { readingTime } = messages.blog;
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="border-border mt-12 border-t pt-8">
      <div className="grid gap-5 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-9">
        <div>
          <h2 id={headingId} className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">
            {shelf.title}
          </h2>
          <p className="text-text-muted mt-3 text-sm leading-relaxed">{shelf.blurb}</p>
        </div>

        <div className="min-w-0">
          <div className="divide-border border-border bg-surface rounded-panel divide-y overflow-hidden border">
            {entries.map(({ kind, post }) => (
              <article key={post.slug} lang="en" className="px-5 py-4 sm:px-6 sm:py-5">
                <div className="text-text-muted flex flex-wrap items-center gap-x-2 gap-y-1 text-xs uppercase">
                  <span className="text-accent font-semibold tracking-[0.14em]">{shelf[KICKER_KEYS[kind]]}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{readingTime.replace('{minutes}', String(post.readingTimeMinutes))}</span>
                </div>
                <h3 className="mt-1.5 text-base font-semibold tracking-tight sm:text-lg">
                  <Link to="/$locale/blog/$slug" params={{ locale, slug: post.slug }} className="hover:text-accent transition-colors duration-200">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-text-muted mt-1.5 text-sm leading-relaxed">{post.summary}</p>
                {post.tags.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <TagLink key={tag} tag={tag} />
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>

          <Link
            to="/$locale/blog"
            params={{ locale }}
            className="text-accent decoration-accent/40 hover:decoration-accent mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm underline underline-offset-4 transition-colors duration-200"
          >
            {shelf.allWriting}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
