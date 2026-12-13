import { type ComponentPropsWithoutRef, type JSX, type ReactNode } from 'react';

import { cn } from '@/shared/utils/cn';

type FloatingControlProps = ComponentPropsWithoutRef<'div'> & {
  children: ReactNode;
  top?: string;
};

/** Fixed top-right container for global header controls. */
export function FloatingControl({ children, className, top = 'top-4', ...props }: FloatingControlProps): JSX.Element {
  return (
    <div className={cn('fixed right-4 z-50', top, className)} {...props}>
      {children}
    </div>
  );
}
