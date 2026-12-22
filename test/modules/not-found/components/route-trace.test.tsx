import { renderWithProviders } from '@test/render';
import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { RouteTrace } from '@/modules/not-found/components/route-trace';

describe('RouteTrace', () => {
  it('shows the failed path, branch hint and error log', async () => {
    renderWithProviders(<RouteTrace pathname="/en/blog/typo" />, { route: '/en/blog/typo' });

    expect(await screen.findByText('hint: /en/blog is a real route.')).toBeInTheDocument();
    expect(screen.getByText(/route trace/i)).toBeInTheDocument();
    expect(screen.getByRole('log', { name: 'Route trace output' })).toHaveTextContent('error: no route matches that path.');
  });

  it('runs help and unknown commands and keeps command history', async () => {
    renderWithProviders(<RouteTrace pathname="/en/blog/typo" />, { route: '/en/blog/typo' });

    const input = await screen.findByRole('textbox', { name: 'Command' });
    const log = screen.getByRole('log', { name: 'Route trace output' });

    fireEvent.change(input, { target: { value: 'help' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(log).toHaveTextContent('$ help');
    expect(log).toHaveTextContent('home — go to the home page');
    expect(log).toHaveTextContent('blog — open the blog');
    expect(log).toHaveTextContent('help — list these commands');
    expect(input).toHaveValue('');

    fireEvent.change(input, { target: { value: 'nope' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(log).toHaveTextContent('command not found: nope. Try help.');

    fireEvent.keyDown(input, { key: 'ArrowUp' });
    expect(input).toHaveValue('nope');

    fireEvent.keyDown(input, { key: 'ArrowUp' });
    expect(input).toHaveValue('help');

    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(input).toHaveValue('nope');

    fireEvent.keyDown(input, { key: 'Escape' });
    expect(input).toHaveValue('');
  });

  it('localizes the trace copy and uses the localized home branch', async () => {
    renderWithProviders(<RouteTrace pathname="/br/missing" />, { route: '/br/missing' });

    expect(await screen.findByText('dica: /br é uma rota real.')).toBeInTheDocument();
    expect(screen.getByRole('log', { name: 'Saída do trace da rota' })).toHaveTextContent('erro: nenhuma rota corresponde a esse caminho.');
    expect(screen.getByRole('textbox', { name: 'Comando' })).toHaveAttribute('placeholder', 'home, blog, help…');
  });
});
