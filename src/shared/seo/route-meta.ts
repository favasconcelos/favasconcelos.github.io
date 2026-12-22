import { SITE_URL } from '@/shared/config/site';
import { localizedPath } from '@/shared/i18n/paths';
import { HTML_LANG, OG_LOCALE, SUPPORTED_LOCALES, type Locale } from '@/shared/i18n/types';

export type RouteMetaInput = {
  locale: Locale;
  /** Locale-agnostic route path, e.g. `/`, `/blog`, `/blog/hello-world`. */
  routePath: string;
  title: string;
  description: string;
  type?: 'website' | 'article';
  noindex?: boolean;
};

export type RouteMeta = {
  title: string;
  description: string;
  canonical: string | null;
  url: string;
  type: 'website' | 'article';
  noindex: boolean;
  ogLocale: string;
  image: string;
  alternates: Array<{ hreflang: string; href: string }>;
};

/** Builds canonical, Open Graph/Twitter and hreflang metadata for a localized route. */
export function buildRouteMeta({ locale, routePath, title, description, type = 'website', noindex = false }: RouteMetaInput): RouteMeta {
  const url = `${SITE_URL}${localizedPath(locale, routePath)}`;
  const alternates = noindex
    ? []
    : [
        ...SUPPORTED_LOCALES.map((alternate) => ({
          hreflang: HTML_LANG[alternate],
          href: `${SITE_URL}${localizedPath(alternate, routePath)}`,
        })),
        { hreflang: 'x-default', href: `${SITE_URL}${localizedPath('en', routePath)}` },
      ];

  return {
    title,
    description,
    canonical: noindex ? null : url,
    url,
    type,
    noindex,
    ogLocale: OG_LOCALE[locale],
    image: `${SITE_URL}/og-image.png`,
    alternates,
  };
}
