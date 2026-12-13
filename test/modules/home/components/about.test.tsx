import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { About } from '@/modules/home/components/about';

describe('About', () => {
  it('renders the translated title and bio paragraphs', async () => {
    renderWithProviders(<About />);

    expect(await screen.findByRole('heading', { level: 2, name: 'About' })).toBeInTheDocument();

    const paragraph = screen.getByText(/Senior Software Engineer with 15\+ years building full-stack products/);

    expect(paragraph).toHaveClass('reveal');
    expect(paragraph.tagName).toBe('P');
  });
});
