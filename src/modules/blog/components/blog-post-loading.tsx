import type { JSX } from 'react';

import { BlogLoadingRule } from '@/modules/blog/components/blog-loading-rule';

type BlogPostLoadingProps = {
  /** Localized status label announced while the body loads. */
  label: string;
  /** Adds the masthead skeleton for route fallbacks; body loading skips it. */
  showHeader?: boolean;
};

/**
 * Article-shaped placeholder shown while a post body is typeset: optional
 * masthead, prose blocks, a quote, a code panel and a blinking caret.
 */
export function BlogPostLoading({ label, showHeader = false }: BlogPostLoadingProps): JSX.Element {
  return (
    <div role="status" className="blog-loader-enter min-h-[50vh]">
      <span className="sr-only">{label}</span>

      <div aria-hidden="true" className="blog-loader-pulse">
        {showHeader && (
          <>
            <div className="flex flex-wrap items-center gap-x-2">
              <span className="bg-border/60 rounded-control h-2.5 w-16" />
              <span className="bg-accent/40 h-1 w-1 rounded-full" />
              <span className="bg-border/60 rounded-control h-2.5 w-20" />
            </div>

            <div className="mt-4 space-y-3">
              <span className="bg-border/60 rounded-panel block h-8 w-[88%] sm:h-9" />
              <span className="bg-border/40 rounded-panel block h-8 w-[54%] sm:h-9" />
            </div>

            <BlogLoadingRule className="mt-6" />

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="bg-surface border-border rounded-control h-6 w-14 border" />
              <span className="bg-surface border-border rounded-control h-6 w-20 border" />
              <span className="bg-surface border-border rounded-control h-6 w-12 border" />
            </div>
          </>
        )}

        <div className={showHeader ? 'mt-8 space-y-3' : 'space-y-3'}>
          <span className="bg-border/40 rounded-control block h-3 w-full" />
          <span className="bg-border/40 rounded-control block h-3 w-[96%]" />
          <span className="bg-border/40 rounded-control block h-3 w-[91%]" />
          <span className="bg-border/40 rounded-control block h-3 w-[68%]" />
        </div>

        <div className="border-accent/40 mt-8 space-y-3 border-l-2 pl-4">
          <span className="bg-border/40 rounded-control block h-3 w-[94%]" />
          <span className="bg-border/40 rounded-control block h-3 w-[62%]" />
        </div>

        <div className="bg-surface border-border rounded-panel mt-8 space-y-2.5 border p-4 sm:p-5">
          <span className="bg-border/50 rounded-control block h-2.5 w-[58%]" />
          <span className="bg-border/40 rounded-control block h-2.5 w-[74%]" />
          <span className="bg-border/40 rounded-control block h-2.5 w-[46%]" />
          <span className="bg-border/40 rounded-control block h-2.5 w-[66%]" />
        </div>

        <div className="mt-8 space-y-3">
          <span className="bg-border/40 rounded-control block h-3 w-full" />
          <span className="bg-border/40 rounded-control block h-3 w-[88%]" />
          <div className="flex items-center gap-1">
            <span className="bg-border/40 rounded-control h-3 w-[59%]" />
            <span className="bg-accent/70 blog-loader-caret h-4 w-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
