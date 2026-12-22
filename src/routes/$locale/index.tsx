import { createFileRoute } from '@tanstack/react-router';

import { HomePage } from '@/modules/home/home-page';
import { localeFromPublicSegment } from '@/shared/i18n/locale-routes';
import { buildPageHead } from '@/shared/seo/page-head';

export const Route = createFileRoute('/$locale/')({
  head: ({ params }) => buildPageHead({ locale: localeFromPublicSegment(params.locale) ?? 'en', path: '' }),
  component: HomePage,
});
