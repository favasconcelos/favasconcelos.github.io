import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlogRouteLoading } from '@/modules/blog/components/blog-route-loading';

describe('BlogRouteLoading', () => {
  it('keeps the page column and footer while announcing the pending route', async () => {
    renderWithProviders(<BlogRouteLoading label="Loading posts…" />);

    expect(await screen.findByRole('status', { name: 'Loading posts…' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveClass('max-w-3xl');
    expect(screen.getByRole('contentinfo')).toHaveTextContent('© 2026 Felipe Vasconcelos');
  });
});
