import { paths } from "./perilla.paths";
import styles from "./perilla.module.css";

interface Props {
  /** Leave it out where the text beside him already says who he is. */
  alt?: string;
  /** With shoulders, for a place where he is a person rather than a mark. */
  bust?: boolean;
  className?: string;
}

/**
 * Perilla, Luis as a knob (docs/06-marca.md): a round head, a beard with the grip of a dial and a
 * quiff that points. `--turn` and `--flip` move the head (aim.ts), and the eyes follow the pointer
 * (Eyes.tsx). Plain shapes, so he is the same on the server, without scripts and at any size.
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
        <svg viewBox="-33 -33 66 128" className={styles.torso}>
          <path d={paths.shirt} fill="var(--color-accent)" />
          <path d={paths.tee} fill="var(--color-ink)" />
          <path d={paths.neck} fill="var(--color-paper)" />
        </svg>
      )}
      <svg viewBox="-33 -33 66 66" className={styles.head}>
        <path d={paths.skin} fill="var(--color-paper)" />
        <path d={paths.head} fill="var(--color-ink)" />
        <g className={styles.eyes} fill="var(--color-ink)">
          <circle cx={-4.4} cy={-3.7} r={1.45} />
          <circle cx={4.4} cy={-3.7} r={1.45} />
        </g>
        <path d={paths.nose} fill="var(--color-ink)" />
      </svg>
    </span>
  );
}
