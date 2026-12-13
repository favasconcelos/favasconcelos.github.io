import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlogIndexLoading } from '@/modules/blog/components/blog-index-loading';

describe('BlogIndexLoading', () => {
  it('exposes one status region with the translated hidden label', async () => {
    renderWithProviders(<BlogIndexLoading />);

    const label = await screen.findByText('Loading posts…');
    const status = screen.getByRole('status');

    expect(status).toContainElement(label);
    expect(label).toHaveClass('sr-only');
  });

  it('renders the decorative shell session outside the accessibility tree', async () => {
    renderWithProviders(<BlogIndexLoading />);

    await screen.findByText('Loading posts…');
    const status = screen.getByRole('status');
    const decoration = status.querySelector('[aria-hidden="true"]');

    expect(decoration).not.toBeNull();
    expect(decoration).toHaveTextContent('~/blog');
    expect(decoration).toHaveTextContent('$ git fetch --all');
    expect(decoration?.querySelectorAll('a, button, input, select, textarea, [tabindex]')).toHaveLength(0);
  });
});
