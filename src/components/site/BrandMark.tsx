import { paths } from "@/components/character/perilla.paths";

/** Perilla at the size of a letter: no nose, no grip and bigger eyes (docs/06-marca.md). app/icon.svg is the same. */
export function BrandMark() {
  return (
    <svg viewBox="-23.5 -29.5 48 48" aria-hidden>
      <rect x={-23.5} y={-29.5} width={48} height={48} fill="var(--color-sun)" />
      <path d={paths.skin} fill="var(--color-paper)" />
      <path d={paths.small} fill="var(--color-ink)" />
      <circle cx={-4.4} cy={-2} r={2.15} fill="var(--color-ink)" />
      <circle cx={4.4} cy={-2} r={2.15} fill="var(--color-ink)" />
    </svg>
  );
}
