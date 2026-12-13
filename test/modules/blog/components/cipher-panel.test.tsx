import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { CipherPanel } from '@/modules/blog/components/cipher-panel';

describe('CipherPanel', () => {
  it('exposes a single decoding status with the provided label', () => {
    render(<CipherPanel label="Loading posts…" rows={10} indicator="sweep" />);

    const status = screen.getByRole('status', { name: 'Loading posts…' });

    expect(screen.getAllByRole('status')).toHaveLength(1);
    expect(status).toBeInTheDocument();
  });

  it('keeps every decorative glyph and indicator out of the accessibility tree', () => {
    render(<CipherPanel label="Preparing the post…" rows={13} indicator="scan" />);

    const status = screen.getByRole('status', { name: 'Preparing the post…' });

    expect(status.querySelectorAll('[aria-hidden="true"]').length).toBeGreaterThan(0);
    expect(status.querySelectorAll('a, button, input, select, textarea, [tabindex]')).toHaveLength(0);
  });
});
