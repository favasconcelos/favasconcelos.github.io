import { renderWithProviders } from '@test/render';
import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlogIndexPage } from '@/modules/blog/blog-index-page';
import { getPosts, getTags } from '@/modules/blog/lib/posts';

const posts = getPosts();
const tags = getTags();

describe('BlogIndexPage', () => {
  it('lists posts with dates, reading time and localized tag filters', async () => {
    renderWithProviders(<BlogIndexPage posts={posts} tags={tags} />, { route: '/en/blog' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Blog' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Hello, world ;)' })).toHaveAttribute('href', '/en/blog/hello-world');
    expect(screen.getByText('November 4, 2026')).toBeInTheDocument();
    expect(screen.getAllByText('1 min read').length).toBeGreaterThan(0);

    const nav = screen.getByRole('navigation', { name: 'Tags' });

    expect(within(nav).getByRole('link', { name: 'tooling' })).toHaveAttribute('href', '/en/blog?tag=tooling');
    expect(within(nav).queryByRole('link', { name: 'Clear filter' })).not.toBeInTheDocument();
  });

  it('filters posts by the active tag and offers a localized way to clear it', async () => {
    renderWithProviders(<BlogIndexPage posts={posts} tags={tags} />, { route: '/pt/blog?tag=tooling' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Blog' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: "Git doesn't record that you pushed" })).toHaveAttribute('href', '/pt/blog/git-doesnt-record-that-you-pushed');
    expect(screen.queryByRole('link', { name: 'Hello, world ;)' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Limpar filtro' })).toHaveAttribute('href', '/pt/blog');
  });

  it('shows the empty state when no post matches the tag', async () => {
    renderWithProviders(<BlogIndexPage posts={posts} tags={tags} />, { route: '/en/blog?tag=missing' });

    expect(await screen.findByText('No posts yet.')).toBeInTheDocument();
  });
});
