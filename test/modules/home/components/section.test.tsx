import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Section } from '@/modules/home/components/section';

describe('Section', () => {
  it('renders the title and children inside a section by default', () => {
    render(
      <Section title="About">
        <p>Section body</p>
      </Section>,
    );

    const heading = screen.getByRole('heading', { level: 2, name: 'About' });

    expect(heading).toBeInTheDocument();
    expect(screen.getByText('Section body')).toBeInTheDocument();
    expect(heading.closest('section')).not.toBeNull();
  });

  it('renders the requested container with caller classes and content-visibility hints', () => {
    const { container } = render(
      <Section title="Skills" as="div" className="py-4" containIntrinsicSize="0 400px">
        <p>Skills body</p>
      </Section>,
    );
    const root = container.firstElementChild as HTMLElement;

    expect(root.tagName).toBe('DIV');
    expect(root).toHaveClass('py-4');
    expect(root.style.contentVisibility).toBe('auto');
    expect(root.style.containIntrinsicSize).toBe('0px 400px');
  });
});
