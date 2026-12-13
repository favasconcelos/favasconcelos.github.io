import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Icon } from '@/shared/components/icon';
import { IconType } from '@/shared/components/icons/icon-type';

describe('Icon', () => {
  it('maps every icon type to an aria-hidden SVG at the default size', () => {
    for (const type of Object.values(IconType)) {
      const { container, unmount } = render(<Icon type={type} />);
      const svg = container.querySelector('svg');

      expect(svg).toHaveAttribute('width', '20');
      expect(svg).toHaveAttribute('height', '20');
      expect(svg).toHaveAttribute('aria-hidden', 'true');
      unmount();
    }
  });

  it('sizes the SVG through the size prop and forwards the class name', () => {
    const { container } = render(<Icon type={IconType.EMAIL} size={32} className="text-accent" />);
    const svg = container.querySelector('svg');

    expect(svg).toHaveAttribute('width', '32');
    expect(svg).toHaveAttribute('height', '32');
    expect(svg).toHaveClass('shrink-0', 'text-accent');
  });

  it('renders nothing for an unknown icon type', () => {
    const { container } = render(<Icon type={'Unknown' as IconType} />);

    expect(container).toBeEmptyDOMElement();
  });
});
