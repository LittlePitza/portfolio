import styles from "./model.module.css";

interface Props {
  slug: string;
  /** What the machine shows, for anyone who cannot see it. */
  alt: string;
  /** The first one on screen loads at once; the rest wait for the scroll. */
  priority?: boolean;
  sizes?: string;
}

/**
 * A project as a machine: modelled and lit in 3D, rendered to a transparent picture that sits
 * on any colour (docs/04-propuestas.md). ModelTurn draws the turning frames over it; without
 * scripts, on a slow connection or with reduced motion the picture is the whole thing.
 */
export function Model({ slug, alt, priority = false, sizes = "(min-width: 64rem) 60vw, 100vw" }: Props) {
  const base = `/models/${slug}`;
  return (
    <span data-plate data-turn={base} className={styles.model}>
      {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
      <img
        src={`${base}/still-800.webp`}
        srcSet={`${base}/still-800.webp 800w, ${base}/still-1600.webp 1600w`}
        sizes={sizes}
        width={1600}
        height={1200}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        draggable={false}
      />
      <canvas width={1200} height={900} aria-hidden />
    </span>
  );
}
