import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { NotFoundPage } from '@/modules/not-found/not-found-page';

describe('NotFoundPage', () => {
  it('renders the localized fallback and a link back to the localized home', async () => {
    renderWithProviders(<NotFoundPage />, { route: '/en/missing' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByText('The page you are looking for does not exist.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/en');
  });

  it('translates the fallback and home link for other locales', async () => {
    renderWithProviders(<NotFoundPage />, { route: '/pt/missing' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Página não encontrada' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Voltar para o início' })).toHaveAttribute('href', '/pt');
  });
});
