import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlogPostLoading } from '@/modules/blog/components/blog-post-loading';

describe('BlogPostLoading', () => {
  it('announces the body status and reserves the article space', () => {
    render(<BlogPostLoading label="Preparing the post…" />);

    const status = screen.getByRole('status', { name: 'Preparing the post…' });

    expect(screen.getAllByRole('status')).toHaveLength(1);
    expect(status).toHaveClass('min-h-[48vh]', 'font-mono');
  });
});
