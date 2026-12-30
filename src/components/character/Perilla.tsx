import type { CSSProperties } from "react";
import { initials } from "./initials.paths";
import { paths } from "./perilla.paths";
import styles from "./perilla.module.css";

interface Props {
  /** Leave it out where the text beside him already says who he is. */
  alt?: string;
  /** With shoulders, for a place where he is a person rather than a mark. */
  bust?: boolean;
  className?: string;
}

/** Where the H sits so both versions fill the same circle. */
const ON_THE_DIAL = "translate(-11.45 -14.1) scale(0.88)";

/**
 * Luis, in the two versions that are being compared (docs/06-marca.md). Perilla is a knob whose
 * quiff points; Initials is a face made of an H and an L whose three bars of hair point.
 * `data-brand` on <html> says which one shows. aim.ts moves either of them and the eyes follow the
 * pointer (Eyes.tsx). Plain shapes, so he is the same on the server, without scripts and at any size.
 */
export function Perilla({ alt, bust = false, className = "" }: Props) {
  return (
    <span
      data-perilla
      data-bust={bust || undefined}
      role={alt ? "img" : undefined}
      aria-label={alt}
      aria-hidden={alt ? undefined : true}
      className={`${styles.perilla} ${className}`}
    >
      {bust && (
        <svg viewBox="-33 -33 66 128" className={`${styles.layer} ${styles.asPerilla}`}>
          <path d={paths.shirt} fill="var(--color-accent)" />
          <path d={paths.tee} fill="var(--color-ink)" />
          <path d={paths.neck} fill="var(--color-paper)" />
        </svg>
      )}
      <svg viewBox="-33 -33 66 66" className={`${styles.layer} ${styles.head} ${styles.asPerilla}`}>
        <path d={paths.skin} fill="var(--color-paper)" />
        <path d={paths.head} fill="var(--color-ink)" />
        <g className={styles.eyes} fill="var(--color-ink)">
          <circle cx={-4.4} cy={-3.7} r={1.45} />
          <circle cx={4.4} cy={-3.7} r={1.45} />
        </g>
        <path d={paths.nose} fill="var(--color-ink)" />
      </svg>

      <svg viewBox="-33 -33 66 128" className={`${styles.layer} ${styles.asInitials}`}>
        <g transform={ON_THE_DIAL} fill="var(--color-ink)">
          {bust && (
            <>
              <path d={initials.shirt} fill="var(--color-accent)" />
              <path d={initials.tee} />
              <path d={initials.neck} fill="var(--color-paper)" />
            </>
          )}
          <g transform={`translate(0 ${initials.hairline})`}>
            <g className={styles.hair}>
              {initials.bars.map((bar, index) => (
                <path key={bar} data-bar d={bar} style={{ "--bar": index } as CSSProperties} />
              ))}
            </g>
          </g>
          <path d={initials.skin} fill="var(--color-paper)" />
          <path d={initials.letterH} />
          <path d={initials.beard} />
          <path d={initials.letterL} fill="var(--color-accent)" />
          <path d={initials.brow} />
          <g className={styles.eyes}>
            <rect x={6.9} y={5.2} width={2.8} height={2.8} />
            <rect x={initials.width - 9.7} y={5.2} width={2.8} height={2.8} />
          </g>
        </g>
      </svg>
    </span>
  );
}
