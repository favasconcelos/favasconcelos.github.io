import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Skills } from '@/modules/home/components/skills';

describe('Skills', () => {
  it('renders every group with its skill pills', async () => {
    renderWithProviders(<Skills />);

    expect(await screen.findByRole('heading', { level: 2, name: 'Skills' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Languages & Runtimes' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'AI & Automation' })).toBeInTheDocument();

    const skill = screen.getByText('TypeScript');

    expect(skill).toHaveClass('rounded-control', 'border-border');
  });
});
