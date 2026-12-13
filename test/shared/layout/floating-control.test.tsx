import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { FloatingControl } from '@/shared/layout/floating-control';

describe('FloatingControl', () => {
  it('renders a fixed banner landmark with caller offset and classes', () => {
    render(
      <FloatingControl top="top-8" className="flex gap-2">
        <span>Controls</span>
      </FloatingControl>,
    );
    const banner = screen.getByRole('banner');

    expect(banner).toHaveClass('fixed', 'right-4', 'z-50', 'top-8', 'flex', 'gap-2');
    expect(banner).toHaveTextContent('Controls');
  });
});
