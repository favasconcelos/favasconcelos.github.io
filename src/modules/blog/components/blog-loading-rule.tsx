import type { JSX } from 'react';

import { cn } from '@/shared/utils/cn';

type BlogLoadingRuleProps = {
  className?: string;
};

/**
 * Decorative stand-in for the blog's accent rule: the same gradient hairline
 * with a thin ink line sweeping across it while a page is being typeset.
 */
export function BlogLoadingRule({ className }: BlogLoadingRuleProps): JSX.Element {
  return (
    <div aria-hidden="true" className={cn('relative h-0.5 w-24 overflow-hidden opacity-50', className)}>
      <div className="from-accent via-vermillion h-full w-full bg-linear-to-r to-transparent" />
      <span className="bg-text/60 blog-loader-ink absolute inset-y-0 left-0 w-8" />
    </div>
  );
}
