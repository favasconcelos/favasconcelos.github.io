import { createFileRoute } from '@tanstack/react-router';

import { NotFoundPage } from '@/modules/not-found/not-found-page';
import { getMessages } from '@/shared/i18n/messages';
import { SITE_NAME, buildPageHead } from '@/shared/seo/page-head';

export const Route = createFileRoute('/404')({
  head: () => {
    const { blog } = getMessages('en');
    return buildPageHead({
      locale: 'en',
      path: '/404',
      title: `${blog.notFoundTitle} — ${SITE_NAME}`,
      description: blog.notFoundText,
      noindex: true,
    });
  },
  component: NotFoundPage,
});
