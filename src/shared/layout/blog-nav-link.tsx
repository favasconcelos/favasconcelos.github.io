import { Link, useLocation } from '@tanstack/react-router';
import type { JSX } from 'react';

import { buttonVariants } from '@/shared/components/button-variants';
import { useLocale } from '@/shared/hooks/use-locale';
import { pathWithoutLocale } from '@/shared/i18n/locale-routes';

type BlogNavLinkProps = {
  className?: string;
};

/** Toggles between the localized home and blog routes. */
export function BlogNavLink({ className }: BlogNavLinkProps): JSX.Element {
  const { pathname } = useLocation();
  const { locale, messages } = useLocale();
  const onHome = pathWithoutLocale(pathname) === '';
  const label = onHome ? messages.blog.navBlog : messages.blog.navHome;

  return (
    <Link to={onHome ? '/$locale/blog' : '/$locale'} params={{ locale }} className={buttonVariants({ size: 'md', className })}>
      {label}
    </Link>
  );
}
