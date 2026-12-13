import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Markdown } from '@/modules/blog/components/markdown';

const RICH_MARKDOWN = ['# Title', '', '### Subheading', '', '#### Minor heading', '', 'Paragraph with **bold** and `inline code`.', '', '| Name | Value |', '| --- | --- |', '| A | 1 |'].join('\n');

const LIST_MARKDOWN = ['- first', '- second', '', '1. one', '2. two', '', '- [x] done', '- [ ] todo', '', '> quoted text', '', '---'].join('\n');

const MEDIA_MARKDOWN = ['![diagram](/diagram.png)', '', '![](/plain.png)', '', '[relative](/blog)', '', '```ts', 'const answer = 42;', '```'].join('\n');

describe('Markdown', () => {
  it('renders content inside the scoped markdown panel', () => {
    const { container } = render(<Markdown>{'## Heading\n\n[site](https://example.com)'}</Markdown>);

    expect(container.querySelector('.markdown')).not.toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: 'Heading' })).toBeInTheDocument();
  });

  it('maps headings, emphasis, inline code and tables to styled elements', () => {
    render(<Markdown>{RICH_MARKDOWN}</Markdown>);

    expect(screen.getByRole('heading', { level: 2, name: 'Title' })).toHaveClass('text-4xl', 'font-display');
    expect(screen.getByRole('heading', { level: 3, name: 'Subheading' })).toHaveClass('text-2xl', 'font-display');
    expect(screen.getByRole('heading', { level: 4, name: 'Minor heading' })).toHaveClass('text-accent/80');
    expect(screen.getByText('bold').tagName).toBe('STRONG');
    expect(screen.getByText('bold')).toHaveClass('font-semibold');
    expect(screen.getByText('inline code').tagName).toBe('CODE');
    expect(screen.getByText('inline code')).toHaveClass('font-mono');

    expect(screen.getByRole('table')).toHaveClass('w-full', 'border-collapse');
    expect(screen.getAllByRole('columnheader').map((cell) => cell.textContent)).toEqual(['Name', 'Value']);
    expect(screen.getAllByRole('cell').map((cell) => cell.textContent)).toEqual(['A', '1']);
  });

  it('renders lists, task items, quotes and rules', () => {
    render(<Markdown>{LIST_MARKDOWN}</Markdown>);

    const lists = screen.getAllByRole('list');

    expect(lists).toHaveLength(3);
    expect(lists[0]).toHaveClass('list-disc');
    expect(lists[1]).toHaveClass('list-decimal');
    expect(lists[2]).toHaveClass('contains-task-list');

    const [done, todo] = screen.getAllByRole('checkbox');

    expect(done).toBeChecked();
    expect(done).toBeDisabled();
    expect(todo).not.toBeChecked();
    expect(todo).toBeDisabled();

    expect(screen.getByText('quoted text').closest('blockquote')).toHaveClass('border-l-2', 'italic');
    expect(screen.getByRole('separator')).toHaveClass('border-t');
  });

  it('renders images with lazy defaults and leaves internal links in the same tab', () => {
    const { container } = render(<Markdown>{MEDIA_MARKDOWN}</Markdown>);
    const images = container.querySelectorAll('img');

    expect(images).toHaveLength(2);
    expect(images[0]).toHaveAttribute('alt', 'diagram');
    expect(images[0]).toHaveAttribute('loading', 'lazy');
    expect(images[0]).toHaveAttribute('decoding', 'async');
    expect(images[0]).toHaveClass('rounded-panel');
    expect(images[1]).toHaveAttribute('alt', '');

    const internal = screen.getByRole('link', { name: 'relative' });

    expect(internal).toHaveAttribute('href', '/blog');
    expect(internal).not.toHaveAttribute('target');
    expect(internal).not.toHaveAttribute('rel');

    const code = container.querySelector('pre code');

    expect(container.querySelector('pre')).toHaveClass('rounded-panel');
    expect(code?.className).toContain('hljs');
  });

  it('opens external links in a new tab with a safe rel', () => {
    render(<Markdown>{'[site](https://example.com)'}</Markdown>);

    const link = screen.getByRole('link', { name: 'site' });

    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
