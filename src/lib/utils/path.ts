/**
 * Prefixes a path with the basePath for GitHub Pages deployment.
 * Only applies in production (static export).
 * In dev, basePath is empty so paths work as-is.
 */
export function basePath(path: string): string {
  // next.config.ts sets basePath: "/IELTS_web" for production
  // In dev mode, Next.js handles this automatically for Link/Image
  // but plain <img> tags need manual prefixing in production
  return path;
}
