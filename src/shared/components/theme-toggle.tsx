import type { JSX } from 'react';

import { IconButton } from '@/shared/components/icon-button';
import { Moon } from '@/shared/components/icons/moon';
import { Sun } from '@/shared/components/icons/sun';
import { useLocale } from '@/shared/hooks/use-locale';
import { useTheme } from '@/shared/hooks/use-theme';
import { trackThemeChange } from '@/shared/lib/telemetry';

/** Button that switches between light and dark themes. */
export function ThemeToggle(): JSX.Element {
  const { theme, toggleTheme } = useTheme();
  const { messages } = useLocale();
  const isDark = theme === 'dark';
  const label = isDark ? messages.themeToggle.light : messages.themeToggle.dark;

  const handleToggle = () => {
    trackThemeChange(isDark ? 'light' : 'dark');
    toggleTheme();
  };

  return (
    <IconButton onClick={handleToggle} aria-label={label} title={label}>
      {isDark ? <Sun /> : <Moon />}
    </IconButton>
  );
}
