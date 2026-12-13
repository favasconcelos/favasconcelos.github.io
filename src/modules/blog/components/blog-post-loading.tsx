import { useId, type JSX } from 'react';

import { OrbitMark } from '@/modules/blog/components/orbit-mark';
import { cn } from '@/shared/utils/cn';

type BlogPostLoadingProps = {
  /** Localised status text, read from `messages.blog.loadingBody`. */
  label: string;
  className?: string;
};

/**
 * Body fallback for a single post: a compact orbit mark above a hairline trace
 * that sweeps while the markdown loads. Reserves vertical space so the article
 * does not jump in when the body arrives.
 */
export function BlogPostLoading({ label, className }: BlogPostLoadingProps): JSX.Element {
  const labelId = useId();

  return (
    <div role="status" aria-labelledby={labelId} className={cn('loader-orbit-appear flex min-h-[48vh] flex-col items-center justify-center gap-6 py-10', className)}>
      <div aria-hidden="true" className="flex flex-col items-center gap-5">
        <OrbitMark variant="compact" className="size-16" />
        <div className="via-border h-px w-44 overflow-hidden bg-linear-to-r from-transparent to-transparent">
          <span className="loader-orbit-trace from-accent via-vermillion to-accent block h-px w-1/3 bg-linear-to-r" />
        </div>
      </div>
      <span id={labelId} className="sr-only">
        {label}
      </span>
    </div>
  );
}
