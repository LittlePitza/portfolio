import type { CSSProperties, Ref } from "react";
import styles from "./luis.module.css";

interface Props {
  text: string;
  className?: string;
  ref?: Ref<HTMLSpanElement>;
}

/** Words cut out of one solid block, as tall as his palms: something with a straight side to push. */
export function Crate({ text, className = "", ref }: Props) {
  const longest = Math.max(...text.split(" ").map((word) => word.length));
  const size = { "--all": text.length, "--longest": longest } as CSSProperties;
  return (
    <span ref={ref} className={`type-display ${styles.crate} ${className}`} style={size}>
      <span>{text}</span>
    </span>
  );
}
