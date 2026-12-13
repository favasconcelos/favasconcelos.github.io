import { screen } from '@testing-library/react';
import type { JSX } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { usePostBody } from '@/modules/blog/hooks/use-post-body';
import { renderWithProviders } from '@/test/render';

vi.mock('@/modules/blog/lib/posts', () => ({
  loadPostBody: vi.fn(async () => '# Body'),
}));

function BodyProbe({ slug }: { slug: string | undefined }): JSX.Element {
  const { data } = usePostBody(slug);

  return <p>{data ?? 'loading'}</p>;
}

describe('usePostBody', () => {
  it('loads a body through the query layer', async () => {
    renderWithProviders(<BodyProbe slug="hello" />);

    expect(await screen.findByText('# Body')).toBeInTheDocument();
  });

  it('stays disabled without a slug', async () => {
    renderWithProviders(<BodyProbe slug={undefined} />);

    expect(await screen.findByText('loading')).toBeInTheDocument();
  });
});
