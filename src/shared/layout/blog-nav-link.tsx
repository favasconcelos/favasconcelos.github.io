import type { JSX } from 'react';
import { Link, useLocation } from 'react-router';

import { buttonVariants } from '@/shared/components/button-variants';
import { useLocale } from '@/shared/hooks/use-locale';
import { localizedPath } from '@/shared/i18n/locale-routes';

type BlogNavLinkProps = {
  className?: string;
};

/** Toggles between the localized home and blog routes. */
export function BlogNavLink({ className }: BlogNavLinkProps): JSX.Element {
  const { pathname } = useLocation();
  const { locale, messages } = useLocale();
  const homePath = localizedPath(locale);
  const onHome = pathname === homePath || pathname === `${homePath}/`;
  const label = onHome ? messages.blog.navBlog : messages.blog.navHome;

  return (
    <Link to={onHome ? localizedPath(locale, '/blog') : homePath} className={buttonVariants({ size: 'md', className })}>
      {label}
    </Link>
  );
}
