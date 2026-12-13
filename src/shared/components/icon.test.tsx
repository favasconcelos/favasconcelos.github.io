import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Icon } from '@/shared/components/icon';
import { IconType } from '@/shared/components/icons/icon-type';

describe('Icon', () => {
  it('sizes the SVG through the size prop and forwards the class name', () => {
    const { container } = render(<Icon type={IconType.EMAIL} size={32} className="text-accent" />);
    const svg = container.querySelector('svg');

    expect(svg).toHaveAttribute('width', '32');
    expect(svg).toHaveAttribute('height', '32');
    expect(svg).toHaveClass('shrink-0', 'text-accent');
  });
});
