import { createFileRoute } from '@tanstack/react-router';

import { HomePage } from '@/modules/home/home-page';
import { localeFromSegment } from '@/shared/i18n/locale-routes';
import { buildPageHead } from '@/shared/seo/page-head';

export const Route = createFileRoute('/$locale/')({
  head: ({ params }) => buildPageHead({ locale: localeFromSegment(params.locale) ?? 'en', path: '' }),
  component: HomePage,
});
