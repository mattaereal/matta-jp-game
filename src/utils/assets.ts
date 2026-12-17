/**
 * Resolves a public asset path against Vite's configured `BASE_URL` so images
 * and audio load cleanly on root domains (`/`), relative deployments (`./`),
 * and subpath hosts such as GitHub Pages (`/matta-jp-game/`).
 */
export function resolveAssetUrl(path: string): string {
  if (!path) return path;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(path)) {
    return path;
  }

  const rawBase = import.meta.env.BASE_URL || './';
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

  if (
    normalizedBase !== '/' &&
    normalizedBase !== './' &&
    path.startsWith(normalizedBase)
  ) {
    return path;
  }

  const cleanPath = path.replace(/^(?:\.\/|\/)+/, '');
  return `${normalizedBase}${cleanPath}`;
}
