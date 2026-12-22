import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { BlogPostPage } from '@/modules/blog/blog-post-page';
import { getPost, loadPostBody } from '@/modules/blog/lib/posts';

let post = getPost('hello-world');
let body = '';

beforeEach(async () => {
  post = getPost('hello-world');
  body = await loadPostBody('hello-world');
});

describe('BlogPostPage', () => {
  it('renders the post metadata and markdown body', async () => {
    if (!post) throw new Error('Expected hello-world post');

    const { container } = renderWithProviders(<BlogPostPage post={post} body={body} />, { route: '/en/blog/hello-world' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Hello, world ;)' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to all posts' })).toHaveAttribute('href', '/en/blog');
    expect(screen.getByText('November 4, 2026')).toBeInTheDocument();
    expect(screen.getByText('1 min read')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'meta' })).toHaveAttribute('href', '/en/blog?tag=meta');
    expect(await screen.findByRole('heading', { level: 2, name: 'Why a blog' })).toBeInTheDocument();
    expect(container.querySelector('article')).toHaveAttribute('lang', 'en');
  });

  it('keeps the article in English while localizing the surrounding blog UI', async () => {
    if (!post) throw new Error('Expected hello-world post');

    const { container } = renderWithProviders(<BlogPostPage post={post} body={body} />, { route: '/pt/blog/hello-world' });

    expect(await screen.findByRole('link', { name: 'Voltar para todos os posts' })).toHaveAttribute('href', '/pt/blog');
    expect(screen.getByRole('heading', { level: 1, name: 'Hello, world ;)' })).toBeInTheDocument();
    expect(container.querySelector('article')).toHaveAttribute('lang', 'en');
  });
});
