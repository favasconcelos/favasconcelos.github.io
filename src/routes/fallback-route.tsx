import type { JSX } from 'react';

import { NotFoundPage } from '@/modules/not-found/not-found-page';
import { getMessages } from '@/shared/i18n/messages';
import { buildPageMeta, SITE_NAME } from '@/shared/lib/page-meta';

export function meta() {
  const { blog } = getMessages('en');

  return buildPageMeta({
    locale: 'en',
    title: `${blog.notFoundTitle} — ${SITE_NAME}`,
    description: blog.notFoundText,
    path: '/404',
    noindex: true,
  });
}

export default function FallbackRoute(): JSX.Element {
  return <NotFoundPage />;
}
