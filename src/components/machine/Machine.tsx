import { drawings } from "./drawings";
import styles from "./machine.module.css";

interface Props {
  slug: string;
  /** What the machine shows, for anyone who cannot see it. Empty where the name beside it says enough. */
  alt: string;
  className?: string;
}

/**
 * A project as a machine, drawn flat on its colour. When its place shows it (nothing above it
 * carries `data-off`) it makes its one gesture; MachineLook lets its layers follow the pointer.
 */
export function Machine({ slug, alt, className = "" }: Props) {
  const Drawing = drawings[slug]!;
  return (
    <span data-plate data-machine className={`${styles.machine} ${className}`}>
      <svg
        viewBox="0 0 800 600"
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
      >
        <Drawing />
      </svg>
    </span>
  );
}
