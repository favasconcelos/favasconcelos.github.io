import { renderWithProviders } from '@test/render';
import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlogIndexPage } from '@/modules/blog/blog-index-page';
import { getPosts, getTags } from '@/modules/blog/lib/posts';

describe('BlogIndexPage', () => {
  it('lists posts with dates, reading time and localized tag links', async () => {
    renderWithProviders(<BlogIndexPage posts={getPosts()} tags={getTags()} />, { route: '/en/blog' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Blog' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Hello, world ;)' })).toHaveAttribute('href', '/en/blog/hello-world');
    expect(screen.getByText('November 4, 2026')).toBeInTheDocument();
    expect(screen.getAllByText('1 min read').length).toBeGreaterThan(0);

    const tags = screen.getByRole('navigation', { name: 'Tags' });

    expect(within(tags).getByRole('link', { name: 'tooling' })).toHaveAttribute('href', '/en/blog?tag=tooling');
    expect(within(tags).queryByRole('link', { name: 'Clear filter' })).not.toBeInTheDocument();
  });

  it('filters posts by the active tag and offers a way to clear it', async () => {
    const posts = getPosts().filter((post) => post.tags.includes('tooling'));

    renderWithProviders(<BlogIndexPage posts={posts} tags={getTags()} activeTag="tooling" />, { route: '/en/blog?tag=tooling' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Blog' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: "Git doesn't record that you pushed" })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Hello, world ;)' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Clear filter' })).toHaveAttribute('href', '/en/blog');
  });

  it('shows the empty state when no post matches the tag', async () => {
    renderWithProviders(<BlogIndexPage posts={[]} tags={getTags()} activeTag="missing" />, { route: '/en/blog?tag=missing' });

    expect(await screen.findByText('No posts yet.')).toBeInTheDocument();
  });

  it('uses the active locale for surrounding UI and links', async () => {
    renderWithProviders(<BlogIndexPage posts={getPosts()} tags={getTags()} />, { route: '/br/blog' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Blog' })).toBeInTheDocument();
    expect(screen.getByText('Os posts são escritos em inglês.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Hello, world ;)' })).toHaveAttribute('href', '/br/blog/hello-world');
  });
});
