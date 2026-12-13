import { type ComponentPropsWithoutRef, type JSX } from 'react';

import { buttonVariants, type ButtonSize, type ButtonVariant } from '@/shared/components/button-variants';

export type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

/** Shared button primitive driven by the design-system variants and size tokens. */
export function Button({ variant = 'secondary', size = 'md', className, type = 'button', ...props }: ButtonProps): JSX.Element {
  return <button type={type} className={buttonVariants({ variant, size, className })} {...props} />;
}
