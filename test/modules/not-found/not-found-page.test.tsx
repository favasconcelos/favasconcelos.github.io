import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { NotFoundPage } from '@/modules/not-found/not-found-page';

describe('NotFoundPage', () => {
  it('renders the translated fallback with a localized home link', async () => {
    renderWithProviders(<NotFoundPage />, { route: '/pt/missing' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Página não encontrada' })).toBeInTheDocument();
    expect(screen.getByText('A página que você procura não existe.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Voltar para o início' })).toHaveAttribute('href', '/pt');
  });
});
