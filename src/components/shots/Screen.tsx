import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Shot } from "@/content/shots";
import styles from "./screen.module.css";

interface Props {
  shot: Shot;
  locale: Locale;
  /** How wide it is shown, for the browser to pick a file. */
  sizes: string;
  className?: string;
  /** Beside a text that already says it, the picture has nothing to add. */
  decorative?: boolean;
}

/** A real screen set in the same black body as the project machines. */
export function Screen({ shot, locale, sizes, className, decorative = false }: Props) {
  return (
    <span className={`${styles.body} ${className ?? ""}`}>
      <Image src={shot.image} alt={decorative ? "" : shot.alt[locale]} sizes={sizes} className={styles.glass} />
    </span>
  );
}
