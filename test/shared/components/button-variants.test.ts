import { describe, expect, it } from 'vitest';

import { buttonVariants } from '@/shared/components/button-variants';

describe('buttonVariants', () => {
  it('uses the secondary medium control tokens by default', () => {
    const classes = buttonVariants();

    expect(classes).toContain('h-control-md');
    expect(classes).toContain('rounded-control');
    expect(classes).toContain('bg-surface/90');
    expect(classes).toContain('shadow-control');
  });

  it('applies the primary and icon variants', () => {
    expect(buttonVariants({ variant: 'primary' })).toContain('bg-accent');
    expect(buttonVariants({ size: 'icon' })).toContain('w-control-md');
  });

  it('appends caller classes after the size tokens', () => {
    const classes = buttonVariants({ className: 'mt-8' });

    expect(classes.endsWith('mt-8')).toBe(true);
  });
});
