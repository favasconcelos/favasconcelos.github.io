import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Button } from '@/shared/components/button';

describe('Button', () => {
  it('defaults to a non-submit button and forwards click handlers', () => {
    const onClick = vi.fn();

    render(<Button onClick={onClick}>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });

    expect(button).toHaveAttribute('type', 'button');

    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('allows submit buttons and applies the requested variant', () => {
    render(
      <Button type="submit" variant="primary" className="mt-4">
        Send
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Send' });

    expect(button).toHaveAttribute('type', 'submit');
    expect(button).toHaveClass('bg-accent', 'mt-4');
  });
});
