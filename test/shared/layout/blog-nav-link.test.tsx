import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlogNavLink } from '@/shared/layout/blog-nav-link';

describe('BlogNavLink', () => {
  it.each([
    ['en', '/en', 'Blog', '/en/blog'],
    ['en', '/en/blog', 'Home', '/en'],
    ['en', '/en/blog/hello-world', 'Home', '/en'],
    ['br', '/pt', 'Blog', '/pt/blog'],
    ['br', '/pt/blog', 'Início', '/pt'],
  ] as const)('for locale %s on %s renders %s pointing at %s', async (locale, pathname, label, href) => {
    renderWithProviders(<BlogNavLink pathname={pathname} />, { locale });

    const link = await screen.findByRole('link', { name: label });

    expect(link).toHaveAttribute('href', href);
  });
});
