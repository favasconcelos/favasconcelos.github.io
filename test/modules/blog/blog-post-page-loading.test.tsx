import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { Route, Routes } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { BlogPostPage } from '@/modules/blog/blog-post-page';
import { usePostBody } from '@/modules/blog/hooks/use-post-body';

vi.mock('@/modules/blog/hooks/use-post-body', () => ({ usePostBody: vi.fn() }));

const mockedUsePostBody = vi.mocked(usePostBody);

beforeEach(() => {
  mockedUsePostBody.mockReturnValue({ data: undefined } as ReturnType<typeof usePostBody>);
});

describe('BlogPostPage loading state', () => {
  it('renders the accessible body placeholder while the markdown is pending', async () => {
    renderWithProviders(
      <Routes>
        <Route path="/blog/:slug" element={<BlogPostPage />} />
      </Routes>,
      { route: '/blog/hello-world' },
    );

    expect(await screen.findByRole('heading', { level: 1, name: 'Hello, world ;)' })).toBeInTheDocument();

    const label = screen.getByText('Preparing the post…');

    expect(screen.getByRole('status')).toContainElement(label);
    expect(label).toHaveClass('sr-only');
    expect(screen.queryByRole('heading', { level: 2, name: 'Why a blog' })).not.toBeInTheDocument();
  });
});
