import styles from "./lab.module.css";

/** A project's name that only breaks between words, so to-work never becomes "to-" and "work". */
export function Name({ children }: { children: string }) {
  return children.split(" ").map((word, index) => (
    <span key={word}>
      {index > 0 && " "}
      <span className={styles.word}>{word}</span>
    </span>
  ));
}
