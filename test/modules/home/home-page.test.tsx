import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { HomePage } from '@/modules/home/home-page';

describe('HomePage', () => {
  it('composes the hero, every section and the wide page shell', async () => {
    const { container } = renderWithProviders(<HomePage />);

    expect(await screen.findByRole('heading', { level: 1, name: 'Felipe Vasconcelos' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'About' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Skills' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Get in Touch' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveClass('w-full', 'overflow-x-hidden');
    expect(container.querySelectorAll('.border-accent\\/20.border-t')).toHaveLength(3);
  });
});
