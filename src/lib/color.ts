/** The site's ink or its paper, whichever has more contrast on a colour (WCAG relative luminance). */
export function inkOn(hex: string) {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const channel = parseInt(hex.slice(at, at + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // Where contrast against #141414 (L 0.007) and against #f6f6f3 (L 0.92) is equal.
  return luminance >= 0.185 ? "#141414" : "#f6f6f3";
}
