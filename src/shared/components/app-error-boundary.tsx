import { captureException } from '@sentry/react';
import { Component, type ErrorInfo, type JSX, type ReactNode } from 'react';

import { Button } from '@/shared/components/button';
import { SkipLink } from '@/shared/components/skip-link';
import { useLocale } from '@/shared/hooks/use-locale';
import { PageShell } from '@/shared/layout/page-shell';

type AppErrorBoundaryProps = {
  children: ReactNode;
};

type AppErrorBoundaryState = {
  hasError: boolean;
};

function ErrorFallback(): JSX.Element {
  const { messages } = useLocale();

  return (
    <>
      <SkipLink />
      <PageShell meta={{ title: messages.errors.title, description: messages.errors.description, path: '/error', noindex: true }}>
        <h1 className="text-3xl font-bold tracking-tight">{messages.errors.title}</h1>
        <p className="text-text-muted mt-4">{messages.errors.description}</p>
        <Button onClick={reloadPage} className="mt-8">
          {messages.errors.retry}
        </Button>
      </PageShell>
    </>
  );
}

function reloadPage(): void {
  window.location.reload();
}

/**
 * Catches render errors in the app tree and shows a translated fallback.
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
