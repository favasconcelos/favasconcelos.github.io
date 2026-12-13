import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Experience } from '@/modules/home/components/experience';

describe('Experience', () => {
  it('renders each role with its grouped or flat highlights', async () => {
    const { container } = renderWithProviders(<Experience />);

    expect(await screen.findByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'adidas' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 4, name: 'Leadership' })).toBeInTheDocument();
    expect(screen.getByText(/Manage 3 direct reports through regular 1:1s/)).toBeInTheDocument();
    expect(screen.getByText('Led full-stack development as team lead (React + Node.js)')).toBeInTheDocument();

    const articles = container.querySelectorAll('article');

    expect(articles).toHaveLength(3);
    expect(articles[0]).toHaveClass('reveal-left');
    expect(articles[1]).toHaveClass('reveal-right');
    expect(articles[2]).toHaveClass('reveal-left');
  });
});
