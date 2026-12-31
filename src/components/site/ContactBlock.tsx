import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/content/site";
import { Bust } from "@/components/character/Bust";
import { ContactEmail } from "./ContactEmail";
import { EMAIL_ID } from "./emailId";
import styles from "./site.module.css";

interface Props {
  locale: Locale;
  /** On the Contact page it is the whole page; elsewhere, how the page ends. */
  page?: boolean;
}

/** How to reach Luis: the address first, then the profiles and the résumé in both languages. */
export function ContactBlock({ locale, page = false }: Props) {
  const { contact } = getDictionary(locale);
  const other = locales.find((candidate) => candidate !== locale)!;
  const Heading = page ? "h1" : "h2";
  const Subheading = page ? "h2" : "h3";
  return (
    <section id="contacto" aria-labelledby="contact-title" className={styles.contact} data-page={page || undefined}>
      <Heading id="contact-title" className={`type-display ${styles.contactTitle}`}>
        {contact.question}
      </Heading>
      <p className={styles.contactLead}>{contact.lead}</p>
      <ContactEmail email={site.email} labels={contact} />
      <div className={styles.after}>
        <Subheading className={styles.afterTitle}>{contact.next}</Subheading>
        <ol>
          {contact.steps.map(({ title, text }, index) => (
            <li key={title}>
              <span aria-hidden className={styles.step}>
                {index + 1}
              </span>
              <p>
                <strong>{title}.</strong> {text}
              </p>
            </li>
          ))}
        </ol>
      </div>
      <ul aria-label={contact.links} className={styles.contactLinks}>
        <li>
          <a href={site.links.linkedin}>LinkedIn</a>
        </li>
        <li>
          <a href={site.links.github}>GitHub</a>
        </li>
        <li>
          <a href={site.cv[locale]} download>
            {contact.cv}
          </a>
        </li>
        <li>
          <a href={site.cv[other]} download>
            {contact.cvOther}
          </a>
        </li>
      </ul>
      {page && <Bust alt="" lookAt={`#${EMAIL_ID}`} className={styles.portrait} />}
    </section>
  );
}
