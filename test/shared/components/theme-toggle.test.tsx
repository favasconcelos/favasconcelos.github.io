import { renderWithProviders } from '@test/render';
import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ThemeToggle } from '@/shared/components/theme-toggle';

describe('ThemeToggle', () => {
  it('renders the control variant and toggles the document theme', async () => {
    renderWithProviders(<ThemeToggle />);

    const button = await screen.findByRole('button', { name: 'Switch to dark theme' });
    expect(button).toHaveClass('h-control-md', 'w-control-md', 'rounded-control', 'bg-surface/90');

    fireEvent.click(button);

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(button).toHaveAccessibleName('Switch to light theme');

    fireEvent.click(button);

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(button).toHaveAccessibleName('Switch to dark theme');
  });
});
