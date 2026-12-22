import { renderWithProviders } from '@test/render';
import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LanguageSwitcher } from '@/shared/components/language-switcher';

describe('LanguageSwitcher', () => {
  it('renders equivalent locale links and marks the active one', async () => {
    renderWithProviders(<LanguageSwitcher pathname="/en/blog" />);

    const group = await screen.findByRole('group', { name: 'Select language' });
    const english = within(group).getByRole('link', { name: 'EN — English' });
    const portuguese = within(group).getByRole('link', { name: 'PT — Portuguese (Brazil)' });
    const spanish = within(group).getByRole('link', { name: 'ES — Spanish' });

    expect(english).toHaveAttribute('href', '/en/blog');
    expect(portuguese).toHaveAttribute('href', '/pt/blog');
    expect(spanish).toHaveAttribute('href', '/es/blog');
    expect(english).toHaveAttribute('aria-current', 'page');
    expect(portuguese).not.toHaveAttribute('aria-current');
    expect(spanish).not.toHaveAttribute('aria-current');
  });

  it('moves the active segment and preserves the route for a non-English locale', async () => {
    renderWithProviders(<LanguageSwitcher pathname="/pt/blog/hello-world" />, { locale: 'br' });

    const group = await screen.findByRole('group', { name: 'Selecionar idioma' });
    const indicator = group.querySelector<HTMLElement>('[aria-hidden="true"]');

    expect(indicator?.style.transform).toBe('translateX(100%)');
    expect(within(group).getByRole('link', { name: 'PT — Português (Brasil)' })).toHaveAttribute('aria-current', 'page');
    expect(within(group).getByRole('link', { name: 'EN — Inglês' })).toHaveAttribute('href', '/en/blog/hello-world');
    expect(within(group).getByRole('link', { name: 'ES — Espanhol' })).toHaveAttribute('href', '/es/blog/hello-world');
  });
});
