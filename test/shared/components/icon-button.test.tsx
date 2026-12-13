import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { IconButton } from '@/shared/components/icon-button';

describe('IconButton', () => {
  it('renders a labelled square button and forwards clicks', () => {
    const onClick = vi.fn();

    render(
      <IconButton aria-label="Close" variant="ghost" onClick={onClick}>
        ×
      </IconButton>,
    );
    const button = screen.getByRole('button', { name: 'Close' });

    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('h-control-md', 'w-control-md', 'rounded-control');
    expect(button).toHaveTextContent('×');

    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
