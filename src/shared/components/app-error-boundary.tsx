import { Component, type ErrorInfo, type JSX, type ReactNode } from 'react';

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
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="border-border bg-surface text-text hover:border-accent hover:text-accent mt-8 rounded-full border px-4 py-2 text-sm transition-colors duration-200"
        >
          {messages.errors.retry}
        </button>
      </PageShell>
    </>
  );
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
  }

  render(): ReactNode {
    return this.state.hasError ? <ErrorFallback /> : this.props.children;
  }
}
