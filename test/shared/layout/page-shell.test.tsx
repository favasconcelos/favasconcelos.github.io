import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';

import { PageShell } from '@/shared/layout/page-shell';

describe('PageShell', () => {
  it('owns the main landmark and footer', async () => {
    renderWithProviders(
      <PageShell>
        <h1>Blog</h1>
      </PageShell>,
      { route: '/en/blog' },
    );

    expect(await screen.findByRole('heading', { level: 1, name: 'Blog' })).toBeInTheDocument();
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getByRole('contentinfo')).toHaveTextContent('© 2026 Felipe Vasconcelos');
  });

  it('switches to the full-bleed layout with the wide prop', async () => {
    renderWithProviders(
      <PageShell wide>
        <p>Content</p>
      </PageShell>,
      { route: '/en' },
    );

    const main = await screen.findByRole('main');
    expect(main).toHaveClass('w-full', 'overflow-x-hidden');
    expect(main).not.toHaveClass('max-w-3xl');
  });

  it('forwards the main ref and caller classes to the main landmark', async () => {
    const mainRef = createRef<HTMLElement>();

    renderWithProviders(
      <PageShell mainRef={mainRef} className="pb-0">
        <p>Content</p>
      </PageShell>,
      { route: '/en' },
    );

    const main = await screen.findByRole('main');

    expect(mainRef.current).toBe(main);
    expect(main).toHaveClass('pb-0');
  });
});
