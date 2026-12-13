import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlogPostLoading } from '@/modules/blog/components/blog-post-loading';

describe('BlogPostLoading', () => {
  it('exposes one status with the provided label', () => {
    render(<BlogPostLoading label="Preparing the post…" />);

    expect(screen.getAllByRole('status')).toHaveLength(1);
    expect(screen.getByRole('status')).toHaveTextContent('Preparing the post…');
  });

  it('renders a decorative article skeleton that reserves height', () => {
    const { container } = render(<BlogPostLoading label="Preparing the post…" />);

    expect(screen.getByRole('status')).toHaveClass('min-h-[50vh]');
    expect(container.querySelectorAll('[aria-hidden="true"]').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('a, button, input, select, textarea, [tabindex="0"]')).toHaveLength(0);
  });
});
