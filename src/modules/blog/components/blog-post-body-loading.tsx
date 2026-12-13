import type { JSX } from 'react';

import { cn } from '@/shared/utils/cn';

const SKELETON_WIDTHS = ['w-[92%]', 'w-[78%]', 'w-[85%]', 'w-[64%]', 'w-[88%]'] as const;

type BlogPostBodyLoadingProps = {
  label: string;
  className?: string;
};

/**
 * Body placeholder for a post while its markdown arrives: a compact terminal
 * command, an indeterminate accent line and mono skeleton rows that hold the
 * article height. Everything visual is decorative; `label` names the status.
 */
export function BlogPostBodyLoading({ label, className }: BlogPostBodyLoadingProps): JSX.Element {
  return (
    <div role="status" className={cn('min-h-[45vh] md:min-h-[52vh]', className)}>
      <span className="sr-only">{label}</span>
      <div aria-hidden="true">
        <div className="loader-shell rounded-panel border-border bg-surface border px-4 py-3 font-mono text-sm">
          <p className="flex items-center gap-2 leading-relaxed">
            <span className="text-accent">$</span>
            <span className="text-text">cat - | markdown</span>
            <span className="loader-caret ml-1" />
          </p>
          <div className="bg-accent/15 mt-3 h-0.5 overflow-hidden rounded-full">
            <div className="loader-sweep-bar bg-accent h-full w-1/3 rounded-full" />
          </div>
        </div>
        <div className="mt-10 space-y-4">
          {SKELETON_WIDTHS.map((width, index) => (
            <div key={width} className="loader-line" style={{ animationDelay: `${260 + index * 100}ms` }}>
              <div className={cn('bg-text-muted/20 h-3 rounded-full', width)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
