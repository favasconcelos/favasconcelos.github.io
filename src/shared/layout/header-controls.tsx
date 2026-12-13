import type { JSX } from 'react';

import { LanguageSwitcher } from '@/shared/components/language-switcher';
import { ThemeToggle } from '@/shared/components/theme-toggle';
import { BlogNavLink } from '@/shared/layout/blog-nav-link';
import { FloatingControl } from '@/shared/layout/floating-control';

/** Global header controls: blog link, theme toggle and language switcher. */
export function HeaderControls(): JSX.Element {
  return (
    <FloatingControl className="flex items-center gap-2">
      <BlogNavLink />
      <ThemeToggle />
      <LanguageSwitcher />
    </FloatingControl>
  );
}
