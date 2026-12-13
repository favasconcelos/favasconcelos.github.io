import { useEffect, type JSX } from 'react';
import { useLocation } from 'react-router';

/** Resets the scroll position whenever the route changes. */
export function ScrollToTop(): JSX.Element | null {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
