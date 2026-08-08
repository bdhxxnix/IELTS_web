/**
 * Prefixes a path with the basePath for GitHub Pages deployment.
 *
 * next.config.ts sets basePath: "/IELTS_web".
 * next/Image and next/Link handle this automatically,
 * but plain <img> tags do NOT — use this helper for them.
 */
export const BASE_PATH = "/IELTS_web";

export function basePath(path: string): string {
  return `${BASE_PATH}${path}`;
}
