export const SUPPORTED_LOCALES = ['en', 'br', 'es'] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

/** Public URL segment for each internal locale id. */
export const LOCALE_SEGMENT: Record<Locale, string> = { en: 'en', br: 'pt', es: 'es' };

/** Internal locale id keyed by its public URL segment. */
export const LOCALE_BY_SEGMENT: Record<string, Locale> = { en: 'en', pt: 'br', es: 'es' };

/** BCP-47 tag for the document. `br` is an internal id; Brazilian Portuguese is `pt-BR`. */
export const HTML_LANG: Record<Locale, string> = { en: 'en', br: 'pt-BR', es: 'es' };

/** Open Graph locale tag for each internal locale id. */
export const OG_LOCALE: Record<Locale, string> = { en: 'en_US', br: 'pt_BR', es: 'es_ES' };

export type Role = {
  company: string;
  title: string;
  period: string;
  location: string;
  sections?: Array<{
    heading: string;
    items: string[];
  }>;
  highlights?: string[];
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type Translation = {
  meta: {
    description: string;
    ogTitle: string;
    ogDescription: string;
    twitterTitle: string;
    twitterDescription: string;
  };
  skipToContent: string;
  hero: {
    role: string;
    tagline: string;
    location: string;
    origin: string;
  };
  about: {
    title: string;
    paragraphs: string[];
  };
  experience: {
    title: string;
    roles: Role[];
  };
  skills: {
    title: string;
    groups: SkillGroup[];
  };
  contact: {
    title: string;
    links: {
      linkedIn: string;
      gitHub: string;
      email: string;
      resume: string;
    };
    externalHint: string;
    copyright: string;
  };
  languageSwitcher: {
    label: string;
    languages: Record<Locale, string>;
  };
  themeToggle: {
    light: string;
    dark: string;
  };
  errors: {
    title: string;
    description: string;
    retry: string;
  };
  blog: {
    navBlog: string;
    navHome: string;
    title: string;
    description: string;
    languageNote: string;
    empty: string;
    loadingPosts: string;
    loadingBody: string;
    tagsLabel: string;
    clearFilter: string;
    readingTime: string;
    backToPosts: string;
    draft: string;
    notFoundTitle: string;
    notFoundText: string;
    backHome: string;
  };
};

/** Narrows an unknown value to a supported locale id. */
export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && SUPPORTED_LOCALES.includes(value as Locale);
}
