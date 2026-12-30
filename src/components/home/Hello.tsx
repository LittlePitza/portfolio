import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { CurtainLink } from "@/components/chrome/Curtain";
import { Perilla } from "@/components/character/Perilla";
import styles from "./hello.module.css";

/** After the work, who made it: two lines and Perilla, who follows the pointer. */
export function Hello({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section className={styles.hello}>
      <div className={styles.text}>
        <h2 className={`type-display ${styles.title}`}>{t.home.title}</h2>
        <p>{t.home.text}</p>
        <CurtainLink href={`/${locale}/about`} label={t.nav.about} className={`button ${styles.link}`}>
          {t.home.about} <span aria-hidden>→</span>
        </CurtainLink>
      </div>
      <Perilla bust alt={t.about.headAlt} className={styles.portrait} />
    </section>
  );
}
