import type { JSX } from 'react';

import { AppErrorBoundary } from '@/shared/components/app-error-boundary';
import { LanguageSwitcher } from '@/shared/components/language-switcher';
import { ThemeToggle } from '@/shared/components/theme-toggle';
import { I18nProvider } from '@/shared/i18n/context';
import type { Locale } from '@/shared/i18n/types';
import { BlogNavLink } from '@/shared/layout/blog-nav-link';
import { FloatingControl } from '@/shared/layout/floating-control';

type HeaderControlsProps = {
  locale: Locale;
  pathname: string;
};

function HeaderControlsInner({ pathname }: { pathname: string }): JSX.Element {
  return (
    <FloatingControl className="flex items-center gap-2">
      <BlogNavLink pathname={pathname} />
      <ThemeToggle />
      <LanguageSwitcher pathname={pathname} />
    </FloatingControl>
  );
}

/** Hydrated global header island: blog link, theme toggle and language switcher. */
export function HeaderControls({ locale, pathname }: HeaderControlsProps): JSX.Element {
  return (
    <I18nProvider locale={locale}>
      <AppErrorBoundary>
        <HeaderControlsInner pathname={pathname} />
      </AppErrorBoundary>
    </I18nProvider>
  );
}
