import { renderWithProviders } from '@test/render';
import { screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { NotFoundPage } from '@/modules/not-found/not-found-page';

describe('NotFoundPage', () => {
  it('renders the translated fallback with noindex metadata and a home link', async () => {
    renderWithProviders(<NotFoundPage />, { route: '/missing' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByText('The page you are looking for does not exist.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');

    await waitFor(() => expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex'));
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
  });
});
