import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { TagLink } from '@/modules/blog/components/tag-link';

describe('TagLink', () => {
  it('encodes the tag filter and exposes the active variant', async () => {
    renderWithProviders(<TagLink tag="weekly tools" active />, { route: '/en/blog' });

    const link = await screen.findByRole('link', { name: 'weekly tools' });

    expect(link).toHaveAttribute('href', '/en/blog?tag=weekly%20tools');
    expect(link).toHaveAttribute('aria-current', 'true');
    expect(link).toHaveClass('rounded-control', 'border-accent', 'bg-accent/15');
  });

  it('uses the muted variant and the current locale prefix', async () => {
    renderWithProviders(<TagLink tag="tooling" />, { route: '/pt/blog' });

    const link = await screen.findByRole('link', { name: 'tooling' });

    expect(link).toHaveAttribute('href', '/pt/blog?tag=tooling');
    expect(link).not.toHaveAttribute('aria-current');
    expect(link).toHaveClass('border-border', 'text-text-muted');
  });
});
