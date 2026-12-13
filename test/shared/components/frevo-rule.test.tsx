import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { FrevoRule } from '@/shared/components/frevo-rule';

describe('FrevoRule', () => {
  it('renders a decorative four-strand rule and merges caller classes last', () => {
    const { container } = render(<FrevoRule className="h-0.5 w-24" />);
    const rule = container.firstElementChild as HTMLElement;

    expect(rule).toHaveAttribute('aria-hidden', 'true');
    expect(rule).toHaveClass('block', 'h-0.5', 'w-24');
    expect(rule.className).toContain('linear-gradient(90deg,var(--culture-yellow),var(--culture-blue),var(--culture-red),var(--culture-green))');
  });
});
