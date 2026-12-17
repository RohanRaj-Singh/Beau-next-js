import fs from 'node:fs';
import path from 'node:path';

/** True when a file exists under `public/` (checked on the server). */
export function publicImageExists(src: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), 'public', src));
  } catch {
    return false;
  }
}

/**
 * Resolves a planned campaign image, falling back to an existing asset.
 * Returns null when neither file exists, so callers can render their own
 * gradient/placeholder instead of a broken image.
 */
export function campaignImage(src: string, fallback?: string): string | null {
  if (publicImageExists(src)) return src;
  if (fallback && publicImageExists(fallback)) return fallback;
  return null;
}
