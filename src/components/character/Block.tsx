import styles from "./luis.module.css";

/** Turn this off and every pushed name goes back to plain letters. */
export const BLOCK = true;

/** One letter cut out of a straight block, for his palms: a t or an A has no edge to push. */
export function Block({ letter }: { letter: string }) {
  return BLOCK ? (
    <span className={styles.block}>
      <b>{letter}</b>
    </span>
  ) : (
    letter
  );
}
