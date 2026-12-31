/**
 * The mark: his face, whose features are an L and an H. This is the only copy of its outlines in
 * the site. The bar draws `small` from here, and `scripts/brand/export.py` reads this file to
 * write the icons, so a change here and one run change it everywhere. Each size is redrawn on a
 * grid of its own: `small` from 24 to 64 pixels and `tab` for 16.
 */
export const mark = {
  small: {
    skin: "M0.8 0L10.2 0L10.2 6.75L9 6.75L9 9.3L2 9.3L2 6.75L0.8 6.75Z",
    ink: "M11 7.5C11 9.709 8.538 11.5 5.5 11.5C2.462 11.5 0 9.709 0 7.5L0 -0.472L1.014 -2.5L3.25 -2.5L2 0L2 6L9 6L9 0L11.25 -4.5L13.486 -4.5L11 0.472ZM3 0.5L6 0.5L6 4.5L8 4.5L8 5.5L5 5.5L5 1.5L3 1.5ZM4.382 0.01L6.137 -3.5L8.373 -3.5L6.623 0L6.618 0.01ZM3 7.5C3 8.328 4.119 9 5.5 9C6.881 9 8 8.328 8 7.5ZM3 2.5L4 2.5L4 3.5L3 3.5ZM7 2.5L8 2.5L8 3.5L7 3.5Z",
    /** The square it sits on, in the same units. */
    tile: { x: -5, y: -8.25, size: 23.5 },
  },
  /** One ink and no skin, on a square of 16 that falls on whole pixels. */
  tab: {
    ink: "M11 7C11 9.761 8.538 12 5.5 12C2.462 12 0 9.761 0 7L0 -0.472L0.764 -2L3 -2L2 0L2 5L9 5L9 0L11 -4L13.236 -4L11 0.472ZM4.382 0.01L5.887 -3L8.123 -3L6.623 0L6.618 0.01ZM5 1L6 1L6 3L8 3L8 4L5 4ZM3 7C3 7.552 4.119 8 5.5 8C6.881 8 8 7.552 8 7ZM3 1L4 1L4 2L3 2ZM7 1L8 1L8 2L7 2Z",
    tile: { x: -1, y: -4, size: 16 },
  },
  colors: { tile: "#f5b82e", skin: "#f6f6f3", ink: "#141414" },
} as const;
