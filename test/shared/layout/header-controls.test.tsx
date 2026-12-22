import { renderWithProviders } from '@test/render';
import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { HeaderControls } from '@/shared/layout/header-controls';

describe('HeaderControls', () => {
  it('renders localized navigation, theme toggle and language links', async () => {
    renderWithProviders(<HeaderControls locale="en" pathname="/en" />);

    const blogLink = await screen.findByRole('link', { name: 'Blog' });
    const themeToggle = await screen.findByRole('button', { name: 'Switch to dark theme' });
    const languages = screen.getByRole('group', { name: 'Select language' });

    expect(blogLink).toHaveAttribute('href', '/en/blog');
    expect(blogLink).toHaveClass('h-control-md', 'rounded-control');
    expect(themeToggle).toHaveClass('h-control-md', 'w-control-md');
    expect(within(languages).getByRole('link', { name: 'EN — English' })).toHaveAttribute('href', '/en');
    expect(within(languages).getByRole('link', { name: 'PT — Portuguese (Brazil)' })).toHaveAttribute('href', '/pt');
  });

  it('localizes the controls and preserves the current route', async () => {
    renderWithProviders(<HeaderControls locale="br" pathname="/pt/blog" />);

    expect(await screen.findByRole('link', { name: 'Início' })).toHaveAttribute('href', '/pt');
    expect(await screen.findByRole('button', { name: 'Mudar para tema escuro' })).toBeInTheDocument();

    const group = await screen.findByRole('group', { name: 'Selecionar idioma' });
    const indicator = group.querySelector<HTMLElement>('[aria-hidden="true"]');

    expect(indicator?.style.transform).toBe('translateX(100%)');
    expect(within(group).getByRole('link', { name: 'EN — Inglês' })).toHaveAttribute('href', '/en/blog');
    expect(within(group).getByRole('link', { name: 'ES — Espanhol' })).toHaveAttribute('href', '/es/blog');
  });
});
