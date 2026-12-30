import styles from "./walker.module.css";

/**
 * Luis pushing his block, for as long as he is on screen: sixteen rendered steps on one strip,
 * walked by CSS. With reduced motion he stands still, mid push. Decoration only.
 */
export function Walker({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`${styles.walker} ${className}`}>
      <span className={styles.strip} />
    </span>
  );
}
