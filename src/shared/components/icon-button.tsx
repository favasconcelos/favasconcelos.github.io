import { type JSX, type ReactNode } from 'react';

import { Button, type ButtonProps } from '@/shared/components/button';

type IconButtonProps = Omit<ButtonProps, 'children' | 'aria-label' | 'size'> & {
  'aria-label': string;
  children: ReactNode;
};

/** Square icon-only button that requires an accessible label. */
export function IconButton({ children, ...props }: IconButtonProps): JSX.Element {
  return (
    <Button size="icon" {...props}>
      {children}
    </Button>
  );
}
