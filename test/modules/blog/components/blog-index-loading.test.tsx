import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlogIndexLoading } from '@/modules/blog/components/blog-index-loading';

describe('BlogIndexLoading', () => {
  it('announces a single localized loading status', async () => {
    renderWithProviders(<BlogIndexLoading />);

    const label = await screen.findByText('Loading posts…');

    expect(label).toHaveClass('sr-only');
    expect(screen.getAllByRole('status')).toHaveLength(1);
    expect(screen.getByRole('status')).toContainElement(label);
  });

  it('keeps the skeleton decorative and non-interactive', async () => {
    const { container } = renderWithProviders(<BlogIndexLoading />);

    await screen.findByText('Loading posts…');

    expect(container.querySelectorAll('[aria-hidden="true"]').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('a, button, input, select, textarea, [tabindex="0"]')).toHaveLength(0);
  });
});
