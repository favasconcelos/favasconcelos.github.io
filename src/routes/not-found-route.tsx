import type { JSX } from 'react';

import { NotFoundPage } from '@/modules/not-found/not-found-page';
import { localeFromSegment, localizedPath } from '@/shared/i18n/locale-routes';
import { getMessages } from '@/shared/i18n/messages';
import { buildPageMeta, SITE_NAME } from '@/shared/lib/page-meta';

import type { Route } from './+types/not-found-route';

export function meta({ params }: Route.MetaArgs) {
  const locale = localeFromSegment(params.locale) ?? 'en';
  const { blog } = getMessages(locale);

  return buildPageMeta({
    locale,
    title: `${blog.notFoundTitle} — ${SITE_NAME}`,
    description: blog.notFoundText,
    path: localizedPath(locale, '/404'),
    noindex: true,
  });
}

export default function NotFoundRoute(): JSX.Element {
  return <NotFoundPage />;
}
