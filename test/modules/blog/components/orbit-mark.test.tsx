import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { OrbitMark } from '@/modules/blog/components/orbit-mark';

describe('OrbitMark', () => {
  it('renders the FV monogram inside a decorative svg', () => {
    const { container } = render(<OrbitMark />);

    const svg = container.querySelector('svg');

    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('text')?.textContent).toBe('FV');
    expect(svg?.querySelector('.loader-orbit-ring')).not.toBeNull();
    expect(svg?.querySelector('.loader-orbit-comet')).not.toBeNull();
  });

  it('drops the lettering for the compact variant', () => {
    const { container } = render(<OrbitMark variant="compact" />);

    expect(container.querySelector('text')).toBeNull();
    expect(container.querySelector('.loader-orbit-comet')).not.toBeNull();
  });
});
