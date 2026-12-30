import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { CurtainLink } from "@/components/chrome/Curtain";
import { Walker } from "@/components/character/Walker";
import { SiteShell } from "./SiteShell";
import styles from "./site.module.css";

/** The 404, drawn by app/[locale]/[...rest]/page.tsx and app/[locale]/not-found.tsx. */
export function NotFoundScreen({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <SiteShell locale={locale}>
      <section className={styles.missing}>
        <div>
          <p className={`type-display ${styles.code}`}>404</p>
          <h1 className={`type-display ${styles.missingTitle}`}>{t.notFound.title}</h1>
          <p className={styles.missingText}>{t.notFound.text}</p>
          <p className={styles.ways}>
            <CurtainLink href={`/${locale}`} label={t.nav.projects} className="button">
              {t.notFound.home}
            </CurtainLink>
            <CurtainLink href={`/${locale}/work`} label={t.nav.projects} className="button">
              {t.notFound.projects}
            </CurtainLink>
          </p>
        </div>
        <Walker className={styles.missingWalker} />
      </section>
    </SiteShell>
  );
}
