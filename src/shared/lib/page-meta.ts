import type { MetaDescriptor } from 'react-router';

import { HTML_LANG, SUPPORTED_LOCALES, type Locale } from '@/shared/i18n/types';

export const SITE_URL = 'https://avasconcelos.com';
export const SITE_NAME = 'Felipe Vasconcelos';

const OG_LOCALE: Record<Locale, string> = { en: 'en_US', br: 'pt_BR', es: 'es_ES' };

export type PageMetaOptions = {
  locale: Locale;
  title: string;
  description: string;
  /** Localized, absolute site path, e.g. `/pt/blog`. */
  path: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  article?: {
    publishedTime?: string;
    tags?: string[];
  };
  /** Localized equivalent paths keyed by internal locale id. */
  alternates?: Record<Locale, string>;
};

/** Builds route metadata descriptors shared by every locale-aware route. */
export function buildPageMeta({
  locale,
  title,
  description,
  path,
  type = 'website',
  noindex = false,
  ogTitle,
  ogDescription,
  twitterTitle,
  twitterDescription,
  article,
  alternates,
}: PageMetaOptions): MetaDescriptor[] {
  const url = `${SITE_URL}${path}`;
  const descriptors: MetaDescriptor[] = [
    { title },
    { name: 'description', content: description },
    { property: 'og:title', content: ogTitle ?? title },
    { property: 'og:description', content: ogDescription ?? description },
    { property: 'og:type', content: type },
    { property: 'og:url', content: url },
    { property: 'og:image', content: `${SITE_URL}/og-image.png` },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:locale', content: OG_LOCALE[locale] },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: twitterTitle ?? title },
    { name: 'twitter:description', content: twitterDescription ?? description },
    { name: 'twitter:image', content: `${SITE_URL}/og-image.png` },
  ];

  if (type === 'article' && article) {
    if (article.publishedTime) {
      descriptors.push({ property: 'article:published_time', content: article.publishedTime });
    }

    for (const tag of article.tags ?? []) {
      descriptors.push({ property: 'article:tag', content: tag });
    }
  }

  if (noindex) {
    descriptors.push({ name: 'robots', content: 'noindex' });
  } else {
    descriptors.push({ tagName: 'link', rel: 'canonical', href: url });
  }

  if (alternates) {
    for (const alternateLocale of SUPPORTED_LOCALES) {
      descriptors.push({
        tagName: 'link',
        rel: 'alternate',
        hreflang: HTML_LANG[alternateLocale],
        href: `${SITE_URL}${alternates[alternateLocale]}`,
      });

      if (alternateLocale !== locale) {
        descriptors.push({ property: 'og:locale:alternate', content: OG_LOCALE[alternateLocale] });
      }
    }

    descriptors.push({ tagName: 'link', rel: 'alternate', hreflang: 'x-default', href: `${SITE_URL}${alternates.en}` });
  }

  return descriptors;
}
