import { renderWithProviders } from '@test/render';
import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LanguageSwitcher } from '@/shared/components/language-switcher';

describe('LanguageSwitcher', () => {
  it('marks the active locale and links each option to the equivalent localized URL', async () => {
    renderWithProviders(<LanguageSwitcher />, { route: '/en/blog?tag=tooling' });

    const nav = await screen.findByRole('navigation', { name: 'Select language' });
    const english = within(nav).getByRole('link', { name: 'EN — English' });
    const portuguese = within(nav).getByRole('link', { name: 'PT — Portuguese (Brazil)' });
    const spanish = within(nav).getByRole('link', { name: 'ES — Spanish' });

    expect(english).toHaveTextContent('EN');
    expect(english).toHaveAttribute('aria-current', 'page');
    expect(english).toHaveAttribute('href', '/en/blog?tag=tooling');
    expect(portuguese).not.toHaveAttribute('aria-current');
    expect(portuguese).toHaveAttribute('href', '/pt/blog?tag=tooling');
    expect(spanish).toHaveAttribute('href', '/es/blog?tag=tooling');
  });

  it('reflects the Portuguese locale selected from the route', async () => {
    renderWithProviders(<LanguageSwitcher />, { route: '/pt/blog' });

    const nav = await screen.findByRole('navigation', { name: 'Selecionar idioma' });
    const portuguese = within(nav).getByRole('link', { name: 'PT — Português (Brasil)' });

    expect(portuguese).toHaveAttribute('aria-current', 'page');
    expect(portuguese).toHaveAttribute('href', '/pt/blog');
  });
});
