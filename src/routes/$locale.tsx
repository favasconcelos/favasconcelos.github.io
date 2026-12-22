import { Outlet, createFileRoute, notFound } from '@tanstack/react-router';
import type { JSX } from 'react';

import { localeFromPublicSegment } from '@/shared/i18n/locale-routes';

export const Route = createFileRoute('/$locale')({
  beforeLoad: ({ params }) => {
    if (!localeFromPublicSegment(params.locale)) throw notFound();
  },
  component: LocaleLayout,
});

function LocaleLayout(): JSX.Element {
  return <Outlet />;
}
