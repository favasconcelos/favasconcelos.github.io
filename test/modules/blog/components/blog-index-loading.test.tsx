import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlogIndexLoading } from '@/modules/blog/components/blog-index-loading';

describe('BlogIndexLoading', () => {
  it('exposes a single status with the localised label', async () => {
    renderWithProviders(<BlogIndexLoading />);

    // The i18n provider renders its own status until messages resolve, so wait
    // for the labelled one that belongs to this surface.
    const status = await screen.findByRole('status', { name: 'Loading posts…' });

    expect(status).toHaveAccessibleName('Loading posts…');
    expect(screen.getAllByRole('status')).toHaveLength(1);
  });

  it('hides the orbit composition and offers no focus targets', async () => {
    const { container } = renderWithProviders(<BlogIndexLoading />);

    await screen.findByRole('status', { name: 'Loading posts…' });

    expect(container.querySelector('main#main')).not.toBeNull();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])')).toHaveLength(0);
  });
});
