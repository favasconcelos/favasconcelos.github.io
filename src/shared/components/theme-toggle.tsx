import type { JSX } from 'react';

import { useLocale } from '@/shared/hooks/use-locale';
import { useTheme } from '@/shared/hooks/use-theme';

/** Button that switches between light and dark themes. */
export function ThemeToggle(): JSX.Element {
  const { theme, toggleTheme } = useTheme();
  const { messages } = useLocale();
  const isDark = theme === 'dark';
  const label = isDark ? messages.themeToggle.light : messages.themeToggle.dark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="border-border bg-surface/90 text-text hover:border-accent hover:text-accent flex h-11 w-11 items-center justify-center rounded-full border shadow-sm backdrop-blur-sm transition duration-200 active:scale-[0.97] active:duration-100 motion-reduce:active:scale-100"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

function SunIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}
