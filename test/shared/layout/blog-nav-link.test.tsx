import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlogNavLink } from '@/shared/layout/blog-nav-link';

describe('BlogNavLink', () => {
  it.each([
    ['/en', 'Blog', '/en/blog'],
    ['/en/blog', 'Home', '/en'],
    ['/pt/blog/hello-world', 'Início', '/pt'],
    ['/es', 'Blog', '/es/blog'],
  ])('on %s renders %s pointing at %s', async (route, label, href) => {
    renderWithProviders(<BlogNavLink />, { route });

    const link = await screen.findByRole('link', { name: label });

    expect(link).toHaveAttribute('href', href);
  });
});
