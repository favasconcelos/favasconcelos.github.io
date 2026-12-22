import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlogPostPage } from '@/modules/blog/blog-post-page';
import { getPost, loadPostBody } from '@/modules/blog/lib/posts';

describe('BlogPostPage', () => {
  it('renders the post metadata and markdown body', async () => {
    const post = getPost('hello-world');
    if (!post) throw new Error('Expected hello-world post');
    const body = await loadPostBody(post.slug);
    const { container } = renderWithProviders(<BlogPostPage post={post} body={body} />, { route: '/en/blog/hello-world' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Hello, world ;)' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to all posts' })).toHaveAttribute('href', '/en/blog');
    expect(screen.getByText('November 4, 2026')).toBeInTheDocument();
    expect(screen.getByText('1 min read')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'meta' })).toHaveAttribute('href', '/en/blog?tag=meta');
    expect(await screen.findByRole('heading', { level: 2, name: 'Why a blog' })).toBeInTheDocument();
    expect(container.querySelector('article')).toHaveAttribute('lang', 'en');
  });

  it('keeps surrounding UI localized and article content in English', async () => {
    const post = getPost('hello-world');
    if (!post) throw new Error('Expected hello-world post');
    const body = await loadPostBody(post.slug);
    const { container } = renderWithProviders(<BlogPostPage post={post} body={body} />, { route: '/br/blog/hello-world' });

    expect(await screen.findByRole('link', { name: 'Voltar para todos os posts' })).toHaveAttribute('href', '/br/blog');
    expect(screen.getByRole('link', { name: 'meta' })).toHaveAttribute('href', '/br/blog?tag=meta');
    expect(container.querySelector('article')).toHaveAttribute('lang', 'en');
    expect(screen.getByRole('heading', { level: 2, name: 'Why a blog' })).toBeInTheDocument();
  });
});
