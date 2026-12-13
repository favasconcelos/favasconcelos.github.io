import type { JSX } from 'react';

import { cn } from '@/shared/utils/cn';

type LoaderProps = {
  label?: string;
  className?: string;
};

/** Inline loading indicator with an accessible status label. */
export function Loader({ label = 'Loading…', className }: LoaderProps): JSX.Element {
  return (
    <div role="status" className={cn('text-text-muted flex items-center justify-center gap-2 py-8 text-sm', className)}>
      <span aria-hidden="true" className="border-border border-t-accent size-4 animate-spin rounded-full border-2 motion-reduce:animate-none" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
