import { useLocation, useNavigate } from '@tanstack/react-router';
import type { JSX, MouseEvent } from 'react';

import { useLocale } from '@/shared/hooks/use-locale';
import { switchLocalePath } from '@/shared/i18n/locale-routes';
import { SUPPORTED_LOCALES, type Locale } from '@/shared/i18n/types';
import { trackLocaleChange } from '@/shared/lib/telemetry';
import { cn } from '@/shared/utils/cn';

const LOCALE_LABELS: Record<Locale, string> = { en: 'EN', br: 'BR', es: 'ES' };

type LanguageOptionProps = {
  code: Locale;
  label: string;
  active: boolean;
  href: string;
  onSelect: (code: Locale) => void;
};

function LanguageOption({ code, label, active, href, onSelect }: LanguageOptionProps): JSX.Element {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (active) {
      event.preventDefault();
      return;
    }
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onSelect(code);
  };

  return (
    <a
      href={href}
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
    </a>
  );
}

/** Segmented control for switching the site language while preserving the current route. */
export function LanguageSwitcher(): JSX.Element {
  const navigate = useNavigate();
  const { pathname, searchStr, hash } = useLocation();
  const { locale, messages } = useLocale();
  const { languages } = messages.languageSwitcher;
  const indicatorOffset = `${SUPPORTED_LOCALES.indexOf(locale) * 100}%`;
  const hrefFor = (code: Locale) => `${switchLocalePath(pathname, code)}${searchStr}${hash ? `#${hash}` : ''}`;

  const handleSelect = (code: Locale) => {
    trackLocaleChange(code);
    navigate({ href: hrefFor(code) });
  };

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
        <LanguageOption key={code} code={code} label={languages[code]} active={code === locale} href={hrefFor(code)} onSelect={handleSelect} />
      ))}
    </div>
  );
}
