import type { JSX } from 'react';
import { Link, useLocation } from 'react-router';

import { useLocale } from '@/shared/hooks/use-locale';

/** Toggles between the home and blog routes. */
export function BlogNavLink(): JSX.Element {
  const { pathname } = useLocation();
  const { messages } = useLocale();
  const onHome = pathname === '/';
  const label = onHome ? messages.blog.navBlog : messages.blog.navHome;

  return (
    <Link
      to={onHome ? '/blog' : '/'}
      className="border-border bg-surface/90 text-text hover:border-accent hover:text-accent flex h-11 items-center rounded-full border px-4 text-xs font-medium shadow-sm backdrop-blur-sm transition duration-200 active:scale-[0.97] active:duration-100 motion-reduce:active:scale-100"
    >
      {label}
    </Link>
  );
}
