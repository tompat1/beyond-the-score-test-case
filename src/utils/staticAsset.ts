import { getStaticFiles } from 'remotion';

/**
 * Checks synchronously whether a file exists inside `public/` using Remotion's
 * built-in static file manifest so compositions can render clean fallbacks
 * instead of crashing when placeholder media has not been added yet.
 */
export const hasStaticAsset = (relativePath: string): boolean => {
  const normalized = relativePath.replace(/^\/+/, '');
  return getStaticFiles().some(
    (file) => file.name.replace(/^\/+/, '') === normalized
  );
};
