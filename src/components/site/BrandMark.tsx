import { initials } from "@/components/character/initials.paths";
import { paths } from "@/components/character/perilla.paths";

/** The mark at the size of a letter, in the two versions being compared (docs/06-marca.md). */
export function BrandMark() {
  return (
    <>
      <svg data-mark-of="perilla" viewBox="-23.5 -29.5 48 48" aria-hidden>
        <rect x={-23.5} y={-29.5} width={48} height={48} fill="var(--color-sun)" />
        <path d={paths.skin} fill="var(--color-paper)" />
        <path d={paths.small} fill="var(--color-ink)" />
        <circle cx={-4.4} cy={-2} r={2.15} fill="var(--color-ink)" />
        <circle cx={4.4} cy={-2} r={2.15} fill="var(--color-ink)" />
      </svg>
      <svg data-mark-of="initials" viewBox="-14.8 -18.6 56 56" aria-hidden>
        <rect x={-14.8} y={-18.6} width={56} height={56} fill="var(--color-sky)" />
        <path d={initials.small.skin} fill="var(--color-paper)" />
        <path d={initials.small.ink} fill="var(--color-ink)" />
        <path d={initials.small.letterL} fill="var(--color-accent)" />
      </svg>
    </>
  );
}
