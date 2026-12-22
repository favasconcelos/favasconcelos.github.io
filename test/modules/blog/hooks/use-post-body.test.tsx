import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import type { JSX } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { usePostBody } from '@/modules/blog/hooks/use-post-body';

vi.mock('@/modules/blog/lib/posts', () => ({
  loadPostBody: vi.fn(async () => '# Body'),
}));

function BodyProbe({ slug, initialBody }: { slug: string | undefined; initialBody?: string }): JSX.Element {
  const { data } = usePostBody(slug, initialBody);

  return <p>{data ?? 'loading'}</p>;
}

describe('usePostBody', () => {
  it('loads a body through the query layer', async () => {
    renderWithProviders(<BodyProbe slug="hello" />);

    expect(await screen.findByText('# Body')).toBeInTheDocument();
  });

  it('uses loader data as the initial body before any query resolves', async () => {
    renderWithProviders(<BodyProbe slug="hello" initialBody="# Preloaded" />);

    expect(await screen.findByText('# Preloaded')).toBeInTheDocument();
  });

  it('stays disabled without a slug', async () => {
    renderWithProviders(<BodyProbe slug={undefined} />);

    expect(await screen.findByText('loading')).toBeInTheDocument();
  });
});
