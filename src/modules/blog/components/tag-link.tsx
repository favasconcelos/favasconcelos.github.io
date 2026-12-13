import type { JSX } from 'react';
import { Link } from 'react-router';

import { cn } from '@/shared/utils/cn';

type TagLinkProps = {
  tag: string;
  active?: boolean;
  className?: string;
};

/** Link that filters the blog index by tag. */
export function TagLink({ tag, active = false, className }: TagLinkProps): JSX.Element {
  return (
    <Link
      to={`/blog?tag=${encodeURIComponent(tag)}`}
      aria-current={active ? 'true' : undefined}
      className={cn(
        'rounded-control border px-2.5 py-0.5 text-xs transition duration-200 active:scale-[0.97] active:duration-100 motion-reduce:active:scale-100',
        active ? 'border-accent bg-accent/15 text-accent' : 'border-border text-text-muted hover:border-accent hover:text-accent',
        className,
      )}
    >
      {tag}
    </Link>
  );
}
