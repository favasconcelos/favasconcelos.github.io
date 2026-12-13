import { type JSX, type ReactNode } from 'react';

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
    <Container className={cn('mx-auto max-w-3xl px-6 py-16', className)} style={containIntrinsicSize ? { contentVisibility: 'auto', containIntrinsicSize } : undefined}>
      <div className="reveal">
        <h2 className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">{title}</h2>
      </div>
      {children}
    </Container>
  );
}
