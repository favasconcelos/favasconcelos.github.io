import { captureException } from '@sentry/react';
import { Component, type ErrorInfo, type JSX, type ReactNode } from 'react';

import { Button } from '@/shared/components/button';
import { useLocale } from '@/shared/hooks/use-locale';
import { localizedPath } from '@/shared/i18n/paths';

type AppErrorBoundaryProps = {
  children: ReactNode;
};

type AppErrorBoundaryState = {
  hasError: boolean;
};

function ErrorFallback(): JSX.Element {
  const { locale, messages } = useLocale();

  return (
    <div role="alert" className="border-vermillion bg-surface text-text rounded-panel shadow-control flex items-center gap-2 border px-3 py-2 text-xs">
      <span>{messages.errors.title}</span>
      <Button size="sm" variant="ghost" onClick={reloadPage}>
        {messages.errors.retry}
      </Button>
      <a href={localizedPath(locale, '/')} className="text-accent underline underline-offset-4">
        {messages.blog.navHome}
      </a>
    </div>
  );
}

function reloadPage(): void {
  window.location.reload();
}

/**
 * Catches render errors in interactive islands and shows a translated fallback.
 * The documented class-component exception to the functional-only rule.
 */
export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Unhandled render error', error, info);
    captureException(error, { extra: { componentStack: info.componentStack } });
  }

  render(): ReactNode {
    return this.state.hasError ? <ErrorFallback /> : this.props.children;
  }
}
