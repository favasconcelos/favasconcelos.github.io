import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { NotFoundPage } from '@/modules/not-found/not-found-page';

describe('NotFoundPage', () => {
  it('renders the translated hybrid fallback with trace, actions and post shelf', async () => {
    const { container } = renderWithProviders(<NotFoundPage />, { route: '/br/missing' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Página não encontrada' })).toBeInTheDocument();
    expect(screen.getByText('A página que você procura não existe. O resto do site continua aqui.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Voltar para o início' })).toHaveAttribute('href', '/br');
    expect(screen.getByRole('link', { name: 'Ler o blog' })).toHaveAttribute('href', '/br/blog');
    expect(container.querySelector('.frevo-art')).toHaveAttribute('aria-hidden', 'true');
    expect(await screen.findByText('dica: /br é uma rota real.')).toBeInTheDocument();

    expect(await screen.findByRole('heading', { level: 2, name: 'Enquanto você está aqui' })).toBeInTheDocument();
    expect(screen.getByText('Algumas notas do blog. Os posts são escritos em inglês.')).toBeInTheDocument();
    expect(screen.getByText('Mais recente')).toBeInTheDocument();
    expect(screen.getByText('Mesma prateleira')).toBeInTheDocument();
    expect(screen.getByText('Primeira nota')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Every write goes through the same lock file' })).toHaveAttribute('href', '/br/blog/every-write-goes-through-the-same-lock-file');
    expect(screen.getByRole('link', { name: "Git doesn't record that you pushed" })).toHaveAttribute('href', '/br/blog/git-doesnt-record-that-you-pushed');
    expect(screen.getByRole('link', { name: 'Hello, world ;)' })).toHaveAttribute('href', '/br/blog/hello-world');
    expect(container.querySelectorAll('article[lang="en"]')).toHaveLength(3);
    expect(screen.getByRole('link', { name: 'Todos os textos' })).toHaveAttribute('href', '/br/blog');
  });

  it('uses the English locale by default and shows the failed path in the trace', async () => {
    renderWithProviders(<NotFoundPage />, { route: '/en/blog/typo' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
    expect(await screen.findByText('hint: /en/blog is a real route.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/en');
    expect(screen.getByRole('link', { name: 'Read the blog' })).toHaveAttribute('href', '/en/blog');
  });
});
