import { mark } from "@/brand/mark";

/** The mark on its square, at the size of a letter (docs/06-marca.md). */
export function BrandMark() {
  const { skin, ink, tile } = mark.small;
  return (
    <svg viewBox={`${tile.x} ${tile.y} ${tile.size} ${tile.size}`} aria-hidden>
      <rect x={tile.x} y={tile.y} width={tile.size} height={tile.size} fill={mark.colors.tile} />
      <path d={skin} fill={mark.colors.skin} />
      <path d={ink} fill={mark.colors.ink} fillRule="evenodd" />
    </svg>
  );
}
