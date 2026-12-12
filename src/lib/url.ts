/** Prefix a site-root path with the configured base (GitHub Pages project path). */
export function u(p: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return base + (p.startsWith('/') ? p : '/' + p);
}
