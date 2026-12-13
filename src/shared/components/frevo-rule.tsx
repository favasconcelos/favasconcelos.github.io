import type { JSX } from 'react';

import { cn } from '@/shared/utils/cn';

const FREVO_GRADIENT = 'bg-[linear-gradient(90deg,var(--culture-yellow),var(--culture-blue),var(--culture-red),var(--culture-green))]';

type FrevoRuleProps = {
  className?: string;
};

/** Decorative four-strand frevo rule; the motif shared by home sections and blog headers. */
export function FrevoRule({ className }: FrevoRuleProps): JSX.Element {
  return <span aria-hidden="true" className={cn('block', FREVO_GRADIENT, className)} />;
}
