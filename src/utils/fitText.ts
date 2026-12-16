/**
 * Deterministic font-size fitting for condensed display type.
 *
 * Barlow Condensed 900 in uppercase averages ~0.42em per glyph (measured on the
 * rendered templates); 0.5 leaves headroom for wide glyphs such as M and W.
 * Being deterministic (no DOM measuring) keeps preview and render identical.
 */
export const fitFontSize = (
  text: string,
  maxSize: number,
  availableWidth: number,
  emPerChar = 0.5,
  minSize = Math.round(maxSize * 0.45),
): number => {
  const chars = Math.max(1, [...text].length);
  const fitted = availableWidth / (chars * emPerChar);
  return Math.round(Math.max(minSize, Math.min(maxSize, fitted)));
};
