import type { JSX } from 'react';

import { buttonVariants } from '@/shared/components/button-variants';
import { useLocale } from '@/shared/hooks/use-locale';
import { localizedPath } from '@/shared/i18n/paths';

type BlogNavLinkProps = {
  /** Current localized pathname, e.g. `/en/blog`. */
  pathname: string;
  className?: string;
};

/** Toggles between the localized home and blog routes. */
export function BlogNavLink({ pathname, className }: BlogNavLinkProps): JSX.Element {
  const { locale, messages } = useLocale();
  const homePath = localizedPath(locale, '/');
  const blogPath = localizedPath(locale, '/blog');
  const onHome = pathname === homePath || pathname === `${homePath}/`;
  const label = onHome ? messages.blog.navBlog : messages.blog.navHome;
  const href = onHome ? blogPath : homePath;

  return (
    <a href={href} className={buttonVariants({ size: 'md', className })}>
      {label}
    </a>
  );
}
