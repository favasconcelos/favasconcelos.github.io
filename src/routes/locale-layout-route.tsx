import type { JSX } from 'react';
import { Outlet } from 'react-router';

import { localeFromSegment } from '@/shared/i18n/locale-routes';

import type { Route } from './+types/locale-layout-route';

/** Validates the `:locale` URL segment before rendering localized child routes. */
export function loader({ params }: Route.LoaderArgs) {
  const locale = localeFromSegment(params.locale);

  if (!locale) {
    throw new Response('Not Found', { status: 404 });
  }

  return { locale };
}

export default function LocaleLayoutRoute(): JSX.Element {
  return <Outlet />;
}
