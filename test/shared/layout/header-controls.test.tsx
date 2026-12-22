import { renderWithProviders } from '@test/render';
import { fireEvent, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { HeaderControls } from '@/shared/layout/header-controls';

describe('HeaderControls', () => {
  it('renders one tokenized control per action', async () => {
    renderWithProviders(<HeaderControls />, { route: '/en' });

    const blogLink = await screen.findByRole('link', { name: 'Blog' });
    const themeToggle = await screen.findByRole('button', { name: 'Switch to dark theme' });

    expect(blogLink).toHaveClass('h-control-md', 'rounded-control');
    expect(themeToggle).toHaveClass('h-control-md', 'w-control-md');
    expect(await screen.findByRole('group', { name: 'Select language' })).toBeInTheDocument();
  });

  it('switches the document language when a locale is chosen', async () => {
    renderWithProviders(<HeaderControls />, { route: '/en' });

    fireEvent.click(await screen.findByRole('link', { name: /Portuguese \(Brazil\)/ }));

    await waitFor(() => expect(document.documentElement.lang).toBe('pt-BR'));
  });

  it('slides the language indicator to the selected segment', async () => {
    renderWithProviders(<HeaderControls />, { route: '/en' });

    const group = await screen.findByRole('group', { name: 'Select language' });
    const indicator = group.querySelector<HTMLElement>('[aria-hidden="true"]');

    expect(indicator?.style.transform).toBe('translateX(0%)');

    fireEvent.click(screen.getByRole('link', { name: /^BR —/ }));
    await waitFor(() => expect(indicator?.style.transform).toBe('translateX(100%)'));

    fireEvent.click(screen.getByRole('link', { name: /^ES —/ }));
    await waitFor(() => expect(indicator?.style.transform).toBe('translateX(200%)'));
  });
});
