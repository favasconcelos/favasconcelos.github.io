import { type JSX, type ReactNode } from 'react';

import { FrevoRule } from '@/shared/components/frevo-rule';
import { cn } from '@/shared/utils/cn';

type SectionTag = 'section' | 'div';

type SectionProps = {
  title: string;
  children: ReactNode;
  className?: string;
  containIntrinsicSize?: string;
  as?: SectionTag;
};

/** Titled section wrapper with optional content-visibility hints. */
export function Section({ title, children, className, containIntrinsicSize, as = 'section' }: SectionProps): JSX.Element {
  const Container = as;

  return (
    <Container className={cn('mx-auto max-w-3xl px-6 py-16 sm:py-20', className)} style={containIntrinsicSize ? { contentVisibility: 'auto', containIntrinsicSize } : undefined}>
      <div className="reveal flex items-center gap-3">
        <FrevoRule className="h-0.5 w-8" />
        <h2 className="text-accent text-xs font-semibold tracking-[0.22em] uppercase">{title}</h2>
      </div>
      {children}
    </Container>
  );
}
