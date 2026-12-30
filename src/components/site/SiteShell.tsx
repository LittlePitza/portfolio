import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/content/site";
import { CurtainLink } from "@/components/chrome/Curtain";
import { Eyes } from "@/components/character/Eyes";
import { BrandMark } from "./BrandMark";
import { BuildStamp } from "./BuildStamp";
import { LocaleSwitch } from "./LocaleSwitch";
import { SiteNav } from "./SiteNav";
import styles from "./site.module.css";

/** The frame of every page: the floating bar, with the whole menu in sight at any width, and the last line. */
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getDictionary(locale);
  return (
    <>
      <Eyes />
      <header className={styles.bar}>
        <CurtainLink href={`/${locale}`} label={site.name} aria-label={site.name} className={styles.brand}>
          <BrandMark />
          <span>{site.name}</span>
        </CurtainLink>
        <nav aria-label={t.nav.label} className={styles.links}>
          <SiteNav
            items={[
              { href: `/${locale}/work`, label: t.nav.projects },
              { href: `/${locale}/about`, label: t.nav.about },
              { href: `/${locale}/contact`, label: t.nav.contact },
            ]}
          />
          <LocaleSwitch current={locale} label={t.nav.language} />
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <footer className={styles.footer}>
        <span>{t.footer.made}</span>
        <BuildStamp locale={locale} footer={t.footer} />
        <a href={site.links.source}>{t.footer.source}</a>
      </footer>
    </>
  );
}
