import { renderWithProviders } from '@test/render';
import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { HeaderControls } from '@/shared/layout/header-controls';

describe('HeaderControls', () => {
  it('renders one tokenized control per action', async () => {
    renderWithProviders(<HeaderControls />, { route: '/en' });

    const blogLink = await screen.findByRole('link', { name: 'Blog' });
    const themeToggle = await screen.findByRole('button', { name: 'Switch to dark theme' });

    expect(blogLink).toHaveClass('h-control-md', 'rounded-control');
    expect(themeToggle).toHaveClass('h-control-md', 'w-control-md');
    expect(await screen.findByRole('navigation', { name: 'Select language' })).toBeInTheDocument();
  });

  it('links to the same page in each locale', async () => {
    renderWithProviders(<HeaderControls />, { route: '/en/blog' });

    const languageNav = await screen.findByRole('navigation', { name: 'Select language' });
    const portuguese = within(languageNav).getByRole('link', { name: /Portuguese \(Brazil\)/ });

    expect(portuguese).toHaveAttribute('href', '/pt/blog');
  });

  it('slides the language indicator to the route locale', async () => {
    renderWithProviders(<HeaderControls />, { route: '/pt' });

    const languageNav = await screen.findByRole('navigation', { name: 'Selecionar idioma' });
    const indicator = languageNav.querySelector<HTMLElement>('[aria-hidden="true"]');

    expect(indicator?.style.transform).toBe('translateX(100%)');
  });
});
