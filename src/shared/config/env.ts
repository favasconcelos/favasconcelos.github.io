/** Typed access to Vite's build-time environment flags. */
export function isDev(): boolean {
  return import.meta.env.DEV ?? false;
}
