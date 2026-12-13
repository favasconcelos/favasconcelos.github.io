import type { JSX } from 'react';
import { Link, useLocation } from 'react-router';

import { buttonVariants } from '@/shared/components/button-variants';
import { useLocale } from '@/shared/hooks/use-locale';

type BlogNavLinkProps = {
  className?: string;
};

/** Toggles between the home and blog routes. */
export function BlogNavLink({ className }: BlogNavLinkProps): JSX.Element {
  const { pathname } = useLocation();
  const { messages } = useLocale();
  const onHome = pathname === '/';
  const label = onHome ? messages.blog.navBlog : messages.blog.navHome;

  return (
    <Link to={onHome ? '/blog' : '/'} className={buttonVariants({ size: 'md', className })}>
      {label}
    </Link>
  );
}
