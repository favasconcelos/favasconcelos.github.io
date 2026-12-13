import type { JSX } from 'react';

import { useLocale } from '@/shared/hooks/use-locale';
import { SUPPORTED_LOCALES, type Locale } from '@/shared/i18n/types';
import { trackLocaleChange } from '@/shared/lib/telemetry';
import { cn } from '@/shared/utils/cn';

const LOCALE_LABELS: Record<Locale, string> = { en: 'EN', br: 'PT', es: 'ES' };

/** Segmented control for switching the site language. */
export function LanguageSwitcher(): JSX.Element {
  const { locale, setLocale, messages } = useLocale();
  const { languages } = messages.languageSwitcher;

  return (
    <div
      className="bg-surface/90 border-border hover:border-accent h-control-md rounded-control shadow-control flex items-center border p-px backdrop-blur-sm transition-colors duration-200"
      role="group"
      aria-label={messages.languageSwitcher.label}
    >
      {SUPPORTED_LOCALES.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            onClick={() => {
              if (active) return;
              trackLocaleChange(code);
              setLocale(code);
            }}
            aria-pressed={active}
            aria-label={languages[code]}
            title={languages[code]}
            className={cn(
              'rounded-control flex h-full items-center px-3 text-xs font-medium transition duration-200 active:scale-[0.97] active:duration-100 motion-reduce:active:scale-100',
              active ? 'bg-accent/15 text-accent ring-accent/50 ring-1' : 'text-text-muted hover:bg-text/5 hover:text-text',
            )}
          >
            {LOCALE_LABELS[code]}
          </button>
        );
      })}
    </div>
  );
}
