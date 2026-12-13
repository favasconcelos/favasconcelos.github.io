import { type ComponentPropsWithoutRef, type JSX, type ReactNode } from 'react';

import { cn } from '@/shared/utils/cn';

type FloatingControlProps = ComponentPropsWithoutRef<'header'> & {
  children: ReactNode;
  top?: string;
};

/** Fixed top-right banner landmark for global header controls. */
export function FloatingControl({ children, className, top = 'top-4', ...props }: FloatingControlProps): JSX.Element {
  return (
    <header className={cn('fixed right-4 z-50', top, className)} {...props}>
      {children}
    </header>
  );
}
