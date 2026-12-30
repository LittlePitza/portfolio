import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/content/site";
import { BrandMark } from "@/components/chrome/BrandMark";
import { CurtainLink } from "@/components/chrome/Curtain";
import { LocaleSwitch } from "@/components/chrome/LocaleSwitch";
import { labCopy, labPath, variants, type VariantId } from "./variants";
import styles from "./lab.module.css";

interface Props {
  locale: Locale;
  variant: VariantId;
  children: ReactNode;
}

/** A proposal's frame: the floating bar, with the A / B / C switch that only the preview has. */
export function LabShell({ locale, variant, children }: Props) {
  const t = getDictionary(locale);
  const copy = labCopy[locale];
  return (
    <>
      <header className={styles.bar}>
        <CurtainLink href={labPath(locale, variant)} label={site.name} aria-label={site.name} className={styles.brand}>
          <BrandMark />
          <span className={styles.brandName}>{site.name}</span>
        </CurtainLink>
        <nav aria-label={copy.proposals} className={styles.switch}>
          {variants.map((option) => (
            <Link key={option.id} href={labPath(locale, option.id)} aria-current={option.id === variant ? "page" : undefined}>
              <b>{option.id.toUpperCase()}</b>
              <span>{option.name[locale]}</span>
            </Link>
          ))}
        </nav>
        <nav aria-label={t.nav.label} className={styles.links}>
          <CurtainLink href={`/${locale}/about`} label={t.nav.about}>
            {t.nav.about}
          </CurtainLink>
          <a href="#contacto">{copy.contact}</a>
          <LocaleSwitch current={locale} label={t.frame.language} size="layer" />
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <footer id="contacto" className={styles.contact}>
        <p className={`${styles.display} ${styles.contactTitle}`}>{copy.write}</p>
        <a href={`mailto:${site.email}`} className={styles.mail}>
          {site.email}
        </a>
        <p className={styles.contactLinks}>
          <CurtainLink href={`/${locale}/about`} label={t.nav.about}>
            {t.nav.about}
          </CurtainLink>
          <a href={site.links.github}>GitHub</a>
          <a href={site.links.linkedin}>LinkedIn</a>
          <a href={site.cv[locale]} download>
            {t.frame.cv}
          </a>
        </p>
      </footer>
    </>
  );
}
