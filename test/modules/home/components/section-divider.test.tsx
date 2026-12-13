import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SectionDivider } from '@/modules/home/components/section-divider';

describe('SectionDivider', () => {
  it('renders a decorative ribbon rule with no content', () => {
    const { container } = render(<SectionDivider />);
    const wrapper = container.firstElementChild as HTMLElement;
    const divider = wrapper.firstElementChild as HTMLElement;

    expect(wrapper).toHaveAttribute('aria-hidden', 'true');
    expect(divider).toHaveClass('section-divider');
    expect(divider).toBeEmptyDOMElement();
  });
});
