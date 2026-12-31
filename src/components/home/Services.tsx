import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { services } from "@/content/services";
import { CurtainLink } from "@/components/chrome/Curtain";
import { matStyle, projectItems } from "@/components/work/items";
import styles from "./services.module.css";

/** What someone with a project can ask for, each thing beside the projects that show it. */
export function Services({ locale }: { locale: Locale }) {
  const { home } = getDictionary(locale);
  const items = projectItems(locale);
  const offered = services
    .map((service) => ({ ...service, proofs: items.filter(({ slug }) => service.shownBy.includes(slug)) }))
    .filter(({ proofs }) => proofs.length > 0);
  return (
    <section aria-labelledby="services-title" className={styles.services}>
      <h2 id="services-title" className={`type-display ${styles.title}`}>
        {home.services}
      </h2>
      <ul className={styles.list}>
        {offered.map(({ title, text, proofs }) => (
          <li key={title.en}>
            <h3 className={styles.name}>{title[locale]}</h3>
            <p className={styles.text}>{text[locale]}</p>
            <ul aria-label={home.shownBy} className={styles.proofs}>
              {proofs.map((item) => (
                <li key={item.slug} style={matStyle(item)}>
                  <CurtainLink href={item.href} label={item.name}>
                    <i aria-hidden /> {item.name}
                  </CurtainLink>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <CurtainLink
        href={`/${locale}/contact`}
        label={getDictionary(locale).contact.title}
        className={`button ${styles.write}`}
      >
        {home.write} <span aria-hidden>→</span>
      </CurtainLink>
    </section>
  );
}
