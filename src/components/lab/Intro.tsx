import type { Locale } from "@/i18n/config";
import { enterStep } from "@/components/ui/enterStep";
import { labCopy } from "./variants";
import styles from "./lab.module.css";

/** Who this is, in two lines, short enough for the work to start on the first screen. */
export function Intro({ locale, heading: Heading = "h1" }: { locale: Locale; heading?: "h1" | "p" }) {
  const copy = labCopy[locale];
  return (
    <section className={styles.intro}>
      <Heading className={`${styles.display} ${styles.title}`}>{copy.title}</Heading>
      <p data-enter style={enterStep(1)} className={styles.lead}>
        {copy.intro}
      </p>
    </section>
  );
}
