import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { TagLink } from '@/modules/blog/components/tag-link';
import { renderWithProviders } from '@/test/render';

describe('TagLink', () => {
  it('encodes the tag filter and exposes the active variant', async () => {
    renderWithProviders(<TagLink tag="weekly tools" active />);

    const link = await screen.findByRole('link', { name: 'weekly tools' });

    expect(link).toHaveAttribute('href', '/blog?tag=weekly%20tools');
    expect(link).toHaveAttribute('aria-current', 'true');
    expect(link).toHaveClass('rounded-control', 'border-accent', 'bg-accent/15');
  });

  it('uses the muted variant when inactive', async () => {
    renderWithProviders(<TagLink tag="tooling" />);

    const link = await screen.findByRole('link', { name: 'tooling' });

    expect(link).not.toHaveAttribute('aria-current');
    expect(link).toHaveClass('border-border', 'text-text-muted');
  });
});
