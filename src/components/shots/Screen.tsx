import type { CSSProperties } from "react";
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
  /** On a phone, a readable square of it instead of the whole at a size nobody can read. */
  square?: boolean;
  /** Beside a text that already says it, the picture has nothing to add. */
  decorative?: boolean;
}

/** A real screen set in the same black body as the project machines. */
export function Screen({ shot, locale, sizes, className, square = false, decorative = false }: Props) {
  return (
    <span className={`${styles.body} ${className ?? ""}`}>
      <Image
        src={shot.image}
        alt={decorative ? "" : shot.alt[locale]}
        sizes={sizes}
        className={styles.glass}
        data-square={square || undefined}
        style={{ "--focus": shot.focus ?? "0%" } as CSSProperties}
      />
    </span>
  );
}
