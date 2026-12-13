import { renderWithProviders } from '@test/render';
import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlogIndexPage } from '@/modules/blog/blog-index-page';

describe('BlogIndexPage', () => {
  it('lists posts with dates, reading time and tag filters', async () => {
    renderWithProviders(<BlogIndexPage />, { route: '/blog' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Blog' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Hello, world ;)' })).toHaveAttribute('href', '/blog/hello-world');
    expect(screen.getByText('November 4, 2026')).toBeInTheDocument();
    expect(screen.getAllByText('1 min read').length).toBeGreaterThan(0);

    const tags = screen.getByRole('navigation', { name: 'Tags' });

    expect(within(tags).getByRole('link', { name: 'tooling' })).toHaveAttribute('href', '/blog?tag=tooling');
    expect(within(tags).queryByRole('link', { name: 'Clear filter' })).not.toBeInTheDocument();
  });

  it('filters posts by the active tag and offers a way to clear it', async () => {
    renderWithProviders(<BlogIndexPage />, { route: '/blog?tag=tooling' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Blog' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: "Git doesn't record that you pushed" })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Hello, world ;)' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Clear filter' })).toHaveAttribute('href', '/blog');
  });

  it('shows the empty state when no post matches the tag', async () => {
    renderWithProviders(<BlogIndexPage />, { route: '/blog?tag=missing' });

    expect(await screen.findByText('No posts yet.')).toBeInTheDocument();
  });
});
