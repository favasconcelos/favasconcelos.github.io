import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlogPostLoading } from '@/modules/blog/components/blog-post-loading';

describe('BlogPostLoading', () => {
  it('exposes the passed label as the only status', () => {
    render(<BlogPostLoading label="Preparing the post…" />);

    const status = screen.getByRole('status');

    expect(status).toHaveAccessibleName('Preparing the post…');
    expect(screen.getAllByRole('status')).toHaveLength(1);
  });

  it('keeps the mark and the trace decorative', () => {
    const { container } = render(<BlogPostLoading label="Preparing the post…" />);

    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('.loader-orbit-trace')).not.toBeNull();
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
