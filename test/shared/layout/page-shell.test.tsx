import { renderWithProviders } from '@test/render';
import { screen, waitFor } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';

import { PageShell } from '@/shared/layout/page-shell';

describe('PageShell', () => {
  it('owns the main landmark, footer and route metadata', async () => {
    renderWithProviders(
      <PageShell meta={{ title: 'Blog — Test', description: 'Test description', path: '/blog' }}>
        <h1>Blog</h1>
      </PageShell>,
    );

    expect(await screen.findByRole('heading', { level: 1, name: 'Blog' })).toBeInTheDocument();
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getByRole('contentinfo')).toHaveTextContent('© 2026 Felipe Vasconcelos');
    await waitFor(() => expect(document.title).toBe('Blog — Test'));
    await waitFor(() => expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute('href', 'https://avasconcelos.com/blog'));
  });

  it('switches to the full-bleed layout with the wide prop', async () => {
    renderWithProviders(
      <PageShell meta={{ title: 'Home', description: 'Home', path: '/' }} wide>
        <p>Content</p>
      </PageShell>,
    );

    const main = await screen.findByRole('main');
    expect(main).toHaveClass('w-full', 'overflow-x-hidden');
    expect(main).not.toHaveClass('max-w-3xl');
  });

  it('forwards the main ref and caller classes to the main landmark', async () => {
    const mainRef = createRef<HTMLElement>();

    renderWithProviders(
      <PageShell meta={{ title: 'Ref', description: 'Ref', path: '/ref' }} mainRef={mainRef} className="pb-0">
        <p>Content</p>
      </PageShell>,
    );

    const main = await screen.findByRole('main');

    expect(mainRef.current).toBe(main);
    expect(main).toHaveClass('pb-0');
  });
});
