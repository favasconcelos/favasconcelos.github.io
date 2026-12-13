import { cn } from '@/shared/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'icon';

const BASE =
  'inline-flex items-center justify-center font-medium transition duration-200 active:scale-[0.97] active:duration-100 motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-50';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-bg border-accent hover:bg-accent-dim hover:border-accent-dim border',
  secondary: 'bg-surface/90 border-border text-text shadow-control hover:border-accent hover:text-accent border backdrop-blur-sm',
  ghost: 'text-text-muted hover:bg-text/5 hover:text-text',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-control-sm rounded-control px-3 text-xs',
  md: 'h-control-md rounded-control px-4 text-xs',
  icon: 'h-control-md w-control-md rounded-control',
};

type ButtonVariantOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

/** Returns the class string for a button variant and size, merging caller overrides last. */
export function buttonVariants({ variant = 'secondary', size = 'md', className }: ButtonVariantOptions = {}): string {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}
