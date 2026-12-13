import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { Route, Routes } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { BlogIndexPage } from '@/modules/blog/blog-index-page';
import { BlogPostPage } from '@/modules/blog/blog-post-page';
import type { PostMeta } from '@/modules/blog/lib/parse-post';
import { getPost, getPosts, getTags, loadPostBody } from '@/modules/blog/lib/posts';

vi.mock('@/modules/blog/lib/posts', () => ({
  getPost: vi.fn(),
  getPosts: vi.fn(),
  getTags: vi.fn(),
  loadPostBody: vi.fn(),
}));

const draft: PostMeta = {
  slug: 'draft-post',
  title: 'Draft post',
  date: '2026-01-02',
  summary: 'Still cooking.',
  tags: [],
  draft: true,
  readingTimeMinutes: 2,
  filename: 'draft-post.md',
};

beforeEach(() => {
  vi.mocked(getPosts).mockReturnValue([draft]);
  vi.mocked(getTags).mockReturnValue([]);
  vi.mocked(getPost).mockReturnValue(draft);
  vi.mocked(loadPostBody).mockResolvedValue('Body.');
});

describe('draft state', () => {
  it('shows the draft badge in the blog index', async () => {
    renderWithProviders(<BlogIndexPage />, { route: '/blog' });

    expect(await screen.findByRole('link', { name: 'Draft post' })).toHaveAttribute('href', '/blog/draft-post');
    expect(screen.getByText('Draft')).toHaveClass('border-vermillion', 'text-vermillion');
  });

  it('shows the draft badge in the post header', async () => {
    renderWithProviders(
      <Routes>
        <Route path="/blog/:slug" element={<BlogPostPage />} />
      </Routes>,
      { route: '/blog/draft-post' },
    );

    expect(await screen.findByRole('heading', { level: 1, name: 'Draft post' })).toBeInTheDocument();
    expect(screen.getByText('Draft')).toHaveClass('border-vermillion', 'text-vermillion');
  });
});
