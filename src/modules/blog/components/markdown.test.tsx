import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Markdown } from '@/modules/blog/components/markdown';

describe('Markdown', () => {
  it('renders content inside the scoped markdown panel', () => {
    const { container } = render(<Markdown>{'## Heading\n\n[site](https://example.com)'}</Markdown>);

    expect(container.querySelector('.markdown')).not.toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: 'Heading' })).toBeInTheDocument();
  });

  it('opens external links in a new tab with a safe rel', () => {
    render(<Markdown>{'[site](https://example.com)'}</Markdown>);

    const link = screen.getByRole('link', { name: 'site' });

    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
