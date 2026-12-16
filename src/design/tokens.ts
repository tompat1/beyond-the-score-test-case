/**
 * Shared design tokens for the website and the Remotion compositions.
 * App.css mirrors these as CSS custom properties on .site-shell.
 */
export const colors = {
  carbon: "#0B0B0D",
  chalk: "#F4F4F0",
  lime: "#CCFF00",
  violet: "#7B2CBF",
  /** Studio example accent, not part of the core palette. */
  orange: "#FF4D00",
} as const;

export const fonts = {
  display: "'Barlow Condensed', Impact, sans-serif",
  mono: "'JetBrains Mono', monospace",
} as const;

/** WCAG relative luminance of a #RRGGBB colour. */
export const relativeLuminance = (hex: string): number => {
  const clean = hex.replace("#", "");
  if (!/^[0-9A-Fa-f]{6}$/.test(clean)) return 1;
  const channel = (i: number) => {
    const c = parseInt(clean.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
};

export const contrastRatio = (a: string, b: string): number => {
  const [l1, l2] = [relativeLuminance(a), relativeLuminance(b)].sort(
    (x, y) => y - x,
  );
  return (l1 + 0.05) / (l2 + 0.05);
};

/** Ink colour (carbon or chalk) that reads best on the given fill. */
export const inkOn = (fill: string): string =>
  contrastRatio(fill, colors.carbon) >= contrastRatio(fill, colors.chalk)
    ? colors.carbon
    : colors.chalk;
