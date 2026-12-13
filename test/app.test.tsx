import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from '@/app';

describe('App', () => {
  it('wires the global chrome around the home route', async () => {
    renderWithProviders(<App />);

    expect(await screen.findByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main');
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(await screen.findByRole('heading', { level: 1, name: 'Felipe Vasconcelos' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main');
  });

  it.each([
    ['/blog', 'Blog'],
    ['/blog/hello-world', 'Hello, world ;)'],
    ['/missing', 'Page not found'],
  ])('resolves %s to its page', async (route, heading) => {
    renderWithProviders(<App />, { route });

    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  });
});
