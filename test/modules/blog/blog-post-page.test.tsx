import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { Route, Routes } from 'react-router';
import { describe, expect, it } from 'vitest';

import { BlogPostPage } from '@/modules/blog/blog-post-page';

function renderPost(route: string) {
  return renderWithProviders(
    <Routes>
      <Route path="/blog/:slug" element={<BlogPostPage />} />
    </Routes>,
    { route },
  );
}

describe('BlogPostPage', () => {
  it('renders the post metadata and markdown body', async () => {
    const { container } = renderPost('/blog/hello-world');

    expect(await screen.findByRole('heading', { level: 1, name: 'Hello, world ;)' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to all posts' })).toHaveAttribute('href', '/blog');
    expect(screen.getByText('November 4, 2026')).toBeInTheDocument();
    expect(screen.getByText('1 min read')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'meta' })).toHaveAttribute('href', '/blog?tag=meta');
    expect(await screen.findByRole('heading', { level: 2, name: 'Why a blog' })).toBeInTheDocument();
    expect(container.querySelector('article')).toHaveAttribute('lang', 'en');
  });

  it('falls back to the not-found page for an unknown slug', async () => {
    renderPost('/blog/missing');

    expect(await screen.findByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
  });
});
