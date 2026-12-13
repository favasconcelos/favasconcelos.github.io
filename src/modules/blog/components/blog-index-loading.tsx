import type { JSX } from 'react';

import { BlogLoadingRule } from '@/modules/blog/components/blog-loading-rule';
import { useLocale } from '@/shared/hooks/use-locale';

/**
 * Route-level placeholder for the blog index: a typeset skeleton of the
 * masthead, description and tag row, sized to the page's content column.
 */
export function BlogIndexLoading(): JSX.Element {
  const { messages } = useLocale();

  return (
    <main id="main" tabIndex={-1} className="blog-loader-enter mx-auto w-full max-w-3xl px-6 pt-24 pb-16">
      <div role="status">
        <span className="sr-only">{messages.blog.loadingPosts}</span>
      </div>

      <div aria-hidden="true" className="blog-loader-pulse min-h-[50vh]">
        <div className="flex items-center gap-2">
          <span className="bg-border/60 rounded-control h-2.5 w-16" />
          <span className="bg-accent/40 h-1 w-1 rounded-full" />
          <span className="bg-border/60 rounded-control h-2.5 w-14" />
        </div>

        <div className="mt-6 space-y-3">
          <span className="bg-border/60 rounded-panel block h-9 w-[72%] sm:h-11" />
          <span className="bg-border/40 rounded-panel block h-9 w-[44%] sm:h-11" />
        </div>

        <BlogLoadingRule className="mt-8" />

        <div className="mt-8 space-y-3">
          <span className="bg-border/40 rounded-control block h-3 w-full" />
          <span className="bg-border/40 rounded-control block h-3 w-[92%]" />
          <span className="bg-border/40 rounded-control block h-3 w-[84%]" />
          <span className="bg-border/40 rounded-control block h-3 w-[58%]" />
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          <span className="bg-surface border-border rounded-control h-6 w-14 border" />
          <span className="bg-surface border-border rounded-control h-6 w-20 border" />
          <span className="bg-surface border-border rounded-control h-6 w-12 border" />
          <span className="bg-surface border-border rounded-control h-6 w-16 border" />
          <span className="bg-surface border-border rounded-control h-6 w-10 border" />
        </div>
      </div>
    </main>
  );
}
