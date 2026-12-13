export const SUPPORTED_LOCALES = ['en', 'br', 'es'] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

/** BCP-47 tag for the document. `br` is an internal id; Brazilian Portuguese is `pt-BR`. */
export const HTML_LANG: Record<Locale, string> = { en: 'en', br: 'pt-BR', es: 'es' };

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

/** Maps a BCP-47 language tag to a supported locale id, or null when unsupported. */
function matchLocale(value: string): Locale | null {
  const normalized = value.split('-')[0].toLowerCase();
  const locale = normalized === 'pt' ? 'br' : normalized;
  return isLocale(locale) ? locale : null;
}

/** Maps a BCP-47 language tag to a supported locale id, falling back to English. */
export function normalizeLocale(value: string): Locale {
  return matchLocale(value) ?? 'en';
}

/** Picks the first supported locale from the browser's language list. */
export function detectLocale(): Locale {
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const language of languages) {
    const locale = matchLocale(language);
    if (locale) return locale;
  }
  return 'en';
}
