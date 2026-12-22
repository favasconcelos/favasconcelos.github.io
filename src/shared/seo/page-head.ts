import type { AnyRouteMatch } from '@tanstack/react-router';

import { PUBLIC_LOCALES, localizedPath } from '@/shared/i18n/locale-routes';
import { getMessages } from '@/shared/i18n/messages';
import { HTML_LANG, type Locale } from '@/shared/i18n/types';

export const SITE_URL = 'https://avasconcelos.com';
export const SITE_NAME = 'Felipe Vasconcelos';

const SITE_IMAGE = `${SITE_URL}/og-image.png`;
const OG_LOCALES: Record<Locale, string> = { en: 'en_US', br: 'pt_BR', es: 'es_ES' };

type HeadMeta = NonNullable<AnyRouteMatch['meta']>[number];
type HeadLink = NonNullable<AnyRouteMatch['links']>[number];

export type PageHeadOptions = {
  locale: Locale;
  /** Unprefixed path: `''` for home, `/blog`, `/blog/:slug`, etc. */
  path: string;
  title?: string;
  description?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  publishedTime?: string;
  tags?: string[];
};

/**
 * Builds per-route head metadata with canonical, locale-aware Open Graph and
 * Twitter tags, and hreflang alternates.
 */
export function buildPageHead({ locale, path, title, description, type = 'website', noindex = false, publishedTime, tags = [] }: PageHeadOptions): {
  meta: HeadMeta[];
  links: HeadLink[];
} {
  const messages = getMessages(locale);
  const resolvedTitle = title ?? messages.meta.ogTitle;
  const resolvedDescription = description ?? messages.meta.description;
  const url = `${SITE_URL}${localizedPath(locale, path)}`;

  const meta: HeadMeta[] = [
    { title: resolvedTitle },
    { name: 'description', content: resolvedDescription },
    { property: 'og:title', content: resolvedTitle },
    { property: 'og:description', content: resolvedDescription },
    { property: 'og:type', content: type },
    { property: 'og:url', content: url },
    { property: 'og:locale', content: OG_LOCALES[locale] },
    { name: 'twitter:title', content: resolvedTitle },
    { name: 'twitter:description', content: resolvedDescription },
  ];

  if (type === 'article') {
    if (publishedTime) meta.push({ property: 'article:published_time', content: publishedTime });
    for (const tag of tags) meta.push({ property: 'article:tag', content: tag });
  }

  if (noindex) meta.push({ name: 'robots', content: 'noindex' });

  const links: HeadLink[] = [];
  if (!noindex) {
    links.push({ rel: 'canonical', href: url });
    for (const publicLocale of PUBLIC_LOCALES) {
      const alternateLocale: Locale = publicLocale === 'pt' ? 'br' : publicLocale;
      links.push({
        rel: 'alternate',
        hrefLang: HTML_LANG[alternateLocale],
        href: `${SITE_URL}${localizedPath(alternateLocale, path)}`,
      });
    }
    links.push({ rel: 'alternate', hrefLang: 'x-default', href: `${SITE_URL}${localizedPath('en', path)}` });
  }

  return { meta, links };
}

/** Shared site-wide Open Graph/Twitter image metadata rendered by the root route. */
export function siteWideMeta(): HeadMeta[] {
  return [
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:image', content: SITE_IMAGE },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: SITE_IMAGE },
  ];
}
