import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SkipLink } from '@/shared/components/skip-link';

describe('SkipLink', () => {
  it('points at the main landmark and stays hidden until focused', async () => {
    renderWithProviders(<SkipLink />);

    const link = await screen.findByRole('link', { name: 'Skip to content' });

    expect(link).toHaveAttribute('href', '#main');
    expect(link).toHaveClass('sr-only', 'focus:not-sr-only');
  });
});
