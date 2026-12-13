/** Typed access to Vite's build-time environment flags. */

/** Public Sentry DSN. Override with `VITE_SENTRY_DSN` to point a fork at another project. */
const DEFAULT_SENTRY_DSN = 'https://b714dc756eb2274868b3fb8ede9acb6f@o4512567521837056.ingest.de.sentry.io/4512594707808336';

export function isDev(): boolean {
  return import.meta.env.DEV ?? false;
}

/** Sentry DSN for the current build, or an empty string when monitoring is disabled. */
export function getSentryDsn(): string {
  return import.meta.env.VITE_SENTRY_DSN ?? DEFAULT_SENTRY_DSN;
}
