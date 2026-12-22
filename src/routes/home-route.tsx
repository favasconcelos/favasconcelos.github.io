import type { JSX } from 'react';

import { HomePage } from '@/modules/home/home-page';
import { localizedAlternatePaths, localeFromSegment, localizedPath } from '@/shared/i18n/locale-routes';
import { getMessages } from '@/shared/i18n/messages';
import { buildPageMeta } from '@/shared/lib/page-meta';

import type { Route } from './+types/home-route';

export function meta({ params }: Route.MetaArgs) {
  const locale = localeFromSegment(params.locale) ?? 'en';
  const messages = getMessages(locale);

  return buildPageMeta({
    locale,
    title: messages.meta.ogTitle,
    description: messages.meta.description,
    path: localizedPath(locale),
    ogTitle: messages.meta.ogTitle,
    ogDescription: messages.meta.ogDescription,
    twitterTitle: messages.meta.twitterTitle,
    twitterDescription: messages.meta.twitterDescription,
    alternates: localizedAlternatePaths(),
  });
}

export default function HomeRoute(): JSX.Element {
  return <HomePage />;
}
