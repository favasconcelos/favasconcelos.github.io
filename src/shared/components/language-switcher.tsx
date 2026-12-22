import type { JSX, MouseEvent } from 'react';
import { Link, useLocation } from 'react-router';

import { useLocale } from '@/shared/hooks/use-locale';
import { replaceLocaleInPath } from '@/shared/i18n/locale-routes';
import { SUPPORTED_LOCALES, type Locale } from '@/shared/i18n/types';
import { trackLocaleChange } from '@/shared/lib/telemetry';
import { cn } from '@/shared/utils/cn';

const LOCALE_LABELS: Record<Locale, string> = { en: 'EN', br: 'PT', es: 'ES' };

type LanguageOptionProps = {
  code: Locale;
  label: string;
  to: string;
  active: boolean;
  onSelect: (code: Locale) => void;
};

function LanguageOption({ code, label, to, active, onSelect }: LanguageOptionProps): JSX.Element {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (active) {
      event.preventDefault();
      return;
    }
    onSelect(code);
  };

  return (
    <Link
      to={to}
      onClick={handleClick}
      aria-current={active ? 'page' : undefined}
      aria-label={`${LOCALE_LABELS[code]} — ${label}`}
      title={label}
      className={cn(
        'rounded-control relative flex h-full min-w-0 flex-1 items-center justify-center px-3 text-xs font-medium transition-[color,transform] duration-200 active:scale-[0.97] active:duration-100 motion-reduce:active:scale-100',
        active ? 'text-accent' : 'text-text-muted hover:text-text',
      )}
    >
      {LOCALE_LABELS[code]}
    </Link>
  );
}

/** Segmented control linking to the same page in each supported language. */
export function LanguageSwitcher(): JSX.Element {
  const { locale, messages } = useLocale();
  const { pathname, search, hash } = useLocation();
  const { languages } = messages.languageSwitcher;
  const indicatorOffset = `${SUPPORTED_LOCALES.indexOf(locale) * 100}%`;

  const handleSelect = (code: Locale) => {
    trackLocaleChange(code);
  };

  return (
    <nav
      className="bg-surface/90 border-border hover:border-accent rounded-control shadow-control h-control-md relative flex items-center border p-px backdrop-blur-sm transition-colors duration-200"
      aria-label={messages.languageSwitcher.label}
    >
      <span
        aria-hidden="true"
        className="bg-accent/15 ring-accent/50 rounded-control pointer-events-none absolute inset-y-px left-px w-[calc((100%_-_2px)/3)] ring-1 transition-transform duration-200 ease-[var(--ease-out)] motion-reduce:transition-none"
        style={{ transform: `translateX(${indicatorOffset})` }}
      />
      {SUPPORTED_LOCALES.map((code) => (
        <LanguageOption key={code} code={code} label={languages[code]} to={`${replaceLocaleInPath(pathname, code)}${search}${hash}`} active={code === locale} onSelect={handleSelect} />
      ))}
    </nav>
  );
}
