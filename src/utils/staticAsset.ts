import { getStaticFiles } from 'remotion';

declare const __PUBLIC_ASSETS__: string[];

/**
 * Uses Vite's generated public asset list in the web player and Remotion's
 * static file manifest in Studio. Missing media gets a clean fallback.
 */
export const hasStaticAsset = (relativePath: string): boolean => {
  const normalized = relativePath.replace(/^\/+/, '');
  if (typeof __PUBLIC_ASSETS__ !== 'undefined') {
    return __PUBLIC_ASSETS__.includes(normalized);
  }
  return getStaticFiles().some(
    (file) => file.name.replace(/^\/+/, '') === normalized
  );
};
