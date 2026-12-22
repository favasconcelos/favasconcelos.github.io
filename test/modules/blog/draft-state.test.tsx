import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlogIndexPage } from '@/modules/blog/blog-index-page';
import { BlogPostPage } from '@/modules/blog/blog-post-page';
import type { PostMeta } from '@/modules/blog/lib/parse-post';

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

describe('draft state', () => {
  it('shows the draft badge in the blog index', async () => {
    renderWithProviders(<BlogIndexPage posts={[draft]} tags={[]} />, { route: '/en/blog' });

    expect(await screen.findByRole('link', { name: 'Draft post' })).toHaveAttribute('href', '/en/blog/draft-post');
    expect(screen.getByText('Draft')).toHaveClass('border-vermillion', 'text-vermillion');
  });

  it('shows the draft badge in the post header', async () => {
    renderWithProviders(<BlogPostPage post={draft} body="Body." />, { route: '/en/blog/draft-post' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Draft post' })).toBeInTheDocument();
    expect(screen.getByText('Draft')).toHaveClass('border-vermillion', 'text-vermillion');
  });
});
