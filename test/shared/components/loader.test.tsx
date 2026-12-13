import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Loader } from '@/shared/components/loader';

describe('Loader', () => {
  it('renders a status region with the default hidden label', () => {
    const { container } = render(<Loader />);
    const status = screen.getByRole('status');

    expect(status).toHaveTextContent('Loading…');
    expect(screen.getByText('Loading…')).toHaveClass('sr-only');
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it('accepts a custom label and caller classes', () => {
    render(<Loader label="Fetching posts" className="min-h-64" />);
    const status = screen.getByRole('status');

    expect(status).toHaveTextContent('Fetching posts');
    expect(status).toHaveClass('min-h-64');
  });
});
