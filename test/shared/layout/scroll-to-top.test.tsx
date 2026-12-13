import { renderWithProviders } from '@test/render';
import { fireEvent, screen } from '@testing-library/react';
import { Route, Routes, useNavigate } from 'react-router';
import { describe, expect, it, vi } from 'vitest';

import { ScrollToTop } from '@/shared/layout/scroll-to-top';

function RouteProbe() {
  const navigate = useNavigate();

  return <button onClick={() => navigate('/blog')}>Go to blog</button>;
}

describe('ScrollToTop', () => {
  it('scrolls to the top on mount and after every route change', async () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);

    renderWithProviders(
      <>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<RouteProbe />} />
          <Route path="/blog" element={<p>Blog route</p>} />
        </Routes>
      </>,
    );

    const goToBlog = await screen.findByRole('button', { name: 'Go to blog' });
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' });

    fireEvent.click(goToBlog);
    await screen.findByText('Blog route');

    expect(scrollTo).toHaveBeenCalledTimes(2);
  });
});
