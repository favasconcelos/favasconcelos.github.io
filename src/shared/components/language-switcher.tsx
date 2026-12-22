import type { JSX } from 'react';

import { useLocale } from '@/shared/hooks/use-locale';
import { swapLocalePath } from '@/shared/i18n/paths';
import { SUPPORTED_LOCALES, type Locale } from '@/shared/i18n/types';
import { trackLocaleChange } from '@/shared/lib/telemetry';
import { cn } from '@/shared/utils/cn';

const LOCALE_LABELS: Record<Locale, string> = { en: 'EN', br: 'PT', es: 'ES' };

type LanguageOptionProps = {
  code: Locale;
  label: string;
  active: boolean;
  href: string;
};

function LanguageOption({ code, label, active, href }: LanguageOptionProps): JSX.Element {
  return (
    <a
      href={href}
      hrefLang={code === 'br' ? 'pt-BR' : code}
      aria-current={active ? 'page' : undefined}
      aria-label={`${LOCALE_LABELS[code]} — ${label}`}
      title={label}
      onClick={(event) => {
        if (active) {
          event.preventDefault();
          return;
        }
        trackLocaleChange(code);
        event.currentTarget.href = `${href}${window.location.search}${window.location.hash}`;
      }}
      className={cn(
        'rounded-control relative flex h-full min-w-0 flex-1 items-center justify-center px-3 text-xs font-medium transition-[color,transform] duration-200 active:scale-[0.97] active:duration-100 motion-reduce:active:scale-100',
        active ? 'text-accent' : 'text-text-muted hover:text-text',
      )}
    >
      {LOCALE_LABELS[code]}
    </a>
  );
}

type LanguageSwitcherProps = {
  /** Current localized pathname, e.g. `/en/blog`. */
  pathname: string;
};

/** Segmented links for switching the site language while keeping the current route. */
export function LanguageSwitcher({ pathname }: LanguageSwitcherProps): JSX.Element {
  const { locale, messages } = useLocale();
  const { languages } = messages.languageSwitcher;
  const indicatorOffset = `${SUPPORTED_LOCALES.indexOf(locale) * 100}%`;

  return (
    <div
      className="bg-surface/90 border-border hover:border-accent rounded-control shadow-control h-control-md relative flex items-center border p-px backdrop-blur-sm transition-colors duration-200"
      role="group"
      aria-label={messages.languageSwitcher.label}
    >
      <span
        aria-hidden="true"
        className="bg-accent/15 ring-accent/50 rounded-control pointer-events-none absolute inset-y-px left-px w-[calc((100%_-_2px)/3)] ring-1 transition-transform duration-200 ease-[var(--ease-out)] motion-reduce:transition-none"
        style={{ transform: `translateX(${indicatorOffset})` }}
      />
      {SUPPORTED_LOCALES.map((code) => (
        <LanguageOption key={code} code={code} label={languages[code]} active={code === locale} href={swapLocalePath(pathname, code)} />
      ))}
    </div>
  );
}
