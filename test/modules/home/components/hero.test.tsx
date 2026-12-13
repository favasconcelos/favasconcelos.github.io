import { renderWithProviders } from '@test/render';
import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Hero } from '@/modules/home/components/hero';

describe('Hero', () => {
  it('renders the headline, location and responsive background sources', async () => {
    const { container } = renderWithProviders(<Hero />);

    expect(await screen.findByRole('heading', { level: 1, name: 'Felipe Vasconcelos' })).toBeInTheDocument();
    expect(screen.getByText('Senior Software Engineer')).toBeInTheDocument();
    expect(screen.getByText('Zaragoza, Spain')).toBeInTheDocument();
    expect(screen.getByText('Originally from Recife, Brazil')).toBeInTheDocument();

    const image = container.querySelector('picture img');
    const sources = Array.from(container.querySelectorAll('picture source'));

    expect(image).toHaveAttribute('alt', '');
    expect(screen.getByText(/Frevo · Recife, PE|Maracatu · Recife, PE/)).toBeInTheDocument();
    expect(image?.getAttribute('src')).toMatch(/\/(frevo|maracatu)\.webp$/);
    expect(sources.map((source) => source.getAttribute('type'))).toEqual(['image/avif', 'image/webp']);
    expect(sources[0]).toHaveAttribute('srcset', expect.stringContaining('-640w.avif 640w'));
    expect(sources[0]).toHaveAttribute('srcset', expect.stringContaining('.avif 1600w'));
    expect(sources[0]).toHaveAttribute('sizes', '(min-width: 1024px) 45vw, 100vw');
    expect(sources[1]).toHaveAttribute('srcset', expect.stringContaining('.webp 1600w'));
    expect(sources[1]).toHaveAttribute('sizes', '(min-width: 1024px) 45vw, 100vw');
  });

  it('rotates the background to the other image on the next day', async () => {
    const first = renderWithProviders(<Hero />);

    await screen.findByRole('heading', { level: 1, name: 'Felipe Vasconcelos' });
    const firstSrc = first.container.querySelector('picture img')?.getAttribute('src');
    first.unmount();

    vi.setSystemTime(new Date('2026-12-14T00:00:00.000Z'));

    const second = renderWithProviders(<Hero />);

    await screen.findByRole('heading', { level: 1, name: 'Felipe Vasconcelos' });
    expect(second.container.querySelector('picture img')?.getAttribute('src')).not.toBe(firstSrc);
  });
});
