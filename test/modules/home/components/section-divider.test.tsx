import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SectionDivider } from '@/modules/home/components/section-divider';

describe('SectionDivider', () => {
  it('renders a decorative rule with no content', () => {
    const { container } = render(<SectionDivider />);
    const divider = container.firstElementChild as HTMLElement;

    expect(divider).toHaveClass('border-t', 'border-accent/20');
    expect(divider).toBeEmptyDOMElement();
  });
});
