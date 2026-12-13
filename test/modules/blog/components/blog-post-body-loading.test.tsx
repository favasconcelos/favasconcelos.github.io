import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlogPostBodyLoading } from '@/modules/blog/components/blog-post-body-loading';

describe('BlogPostBodyLoading', () => {
  it('exposes one status region with the supplied hidden label', () => {
    render(<BlogPostBodyLoading label="Preparing the post…" />);

    const label = screen.getByText('Preparing the post…');
    const status = screen.getByRole('status');

    expect(status).toContainElement(label);
    expect(label).toHaveClass('sr-only');
  });

  it('renders the decorative command and skeleton rows', () => {
    render(<BlogPostBodyLoading label="Preparing the post…" />);

    const decoration = screen.getByRole('status').querySelector('[aria-hidden="true"]');

    expect(decoration).not.toBeNull();
    expect(decoration).toHaveTextContent('$');
    expect(decoration).toHaveTextContent('cat - | markdown');
    expect(decoration?.querySelectorAll('a, button, input, select, textarea, [tabindex]')).toHaveLength(0);
  });
});
