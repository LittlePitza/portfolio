import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { capabilities, education, experience, facts, figures, languages, process } from "@/content/profile";
import { headItems } from "@/content/head";
import { formatRange } from "@/components/about/dates";
import styles from "@/components/about/about.module.css";
import { InsideHead } from "@/components/character/InsideHead";
import { ContactBlock } from "@/components/site/ContactBlock";
import { EnterOnView } from "@/components/ui/EnterOnView";
import { localizedPageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getDictionary(locale);
  return localizedPageMetadata({ locale, path: "/about", title: t.about.title, description: t.about.intro });
}

/** About: who he is beside the portrait that opens, then the journey, what he works with and how. */
export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = getDictionary(locale).about;
  const { anchors } = t;

  return (
    <>
      <EnterOnView />
      <article className={styles.about}>
        <header className={styles.hero}>
          <div className={styles.heroText}>
            <h1 className={`type-display ${styles.title}`}>{t.title}</h1>
            <p className={styles.statement}>{t.statement}</p>
            <p className={styles.intro}>{t.intro}</p>
          </div>
          <div className={styles.heroArt}>
            <InsideHead
              items={headItems.map((item) => ({
                icon: item.icon,
                title: item.title[locale],
                story: item.story[locale],
                signature: item.signature[locale],
              }))}
              labels={{
                question: t.headQuestion,
                hint: t.headHint,
                open: t.headOpen,
                shut: t.headClose,
                close: t.close,
                alt: t.headAlt,
              }}
            />
          </div>
        </header>

        <section id={anchors.journey} aria-labelledby="journey-title" className={styles.section}>
          <h2 id="journey-title" className={`type-display ${styles.heading}`}>
            {t.journey}
          </h2>
          <ol className={styles.journey}>
            {experience.map((role) => {
              const head = (
                <>
                  <span className={styles.dates}>{formatRange(role.from, role.to, locale, t.present)}</span>
                  <span className={styles.role}>
                    <span className={`type-display ${styles.company}`}>{role.company}</span>
                    <span>{role.title[locale]}</span>
                  </span>
                </>
              );
              const lists = [
                { title: t.responsibilities, items: role.responsibilities?.[locale] },
                { title: t.achievements, items: role.achievements?.[locale] },
              ];
              return (
                <li key={role.company}>
                  {role.summary ? (
                    <details className={styles.details}>
                      <summary>{head}</summary>
                      <div className={styles.more}>
                        <p>{role.summary[locale]}</p>
                        {lists.map(
                          ({ title, items }) =>
                            items && (
                              <div key={title}>
                                <h3>{title}</h3>
                                <ul>
                                  {items.map((item) => (
                                    <li key={item}>{item}</li>
                                  ))}
                                </ul>
                              </div>
                            ),
                        )}
                      </div>
                    </details>
                  ) : (
                    <div className={styles.current}>{head}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>

        <section id={anchors.capabilities} aria-labelledby="capabilities-title" className={styles.section}>
          <h2 id="capabilities-title" className={`type-display ${styles.heading}`}>
            {t.capabilities}
          </h2>
          <ul className={styles.cards}>
            {capabilities.map((capability) => (
              <li key={capability.id} data-enter-view className={styles.card}>
                <h3 className="type-display">{capability.title[locale]}</h3>
                <p>{capability.description[locale]}</p>
                <dl>
                  {capability.groups.map((group) => (
                    <div key={group.label[locale]}>
                      <dt>{group.label[locale]}</dt>
                      <dd>{group.items[locale].join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </section>

        <section id={anchors.process} aria-labelledby="process-title" className={styles.process}>
          <h2 id="process-title" className={`type-display ${styles.heading}`}>
            {t.process}
          </h2>
          <ol>
            {process[locale].map((step, index) => (
              <li key={step.step}>
                <span aria-hidden className="type-display">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <ul className={styles.figures}>
            {figures.map((figure) => (
              <li key={figure.value}>
                <span className="type-display">{figure.value}</span>
                {figure.label[locale]}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.last}>
          <div>
            <h2 className={`type-display ${styles.small}`}>{t.education}</h2>
            <ul>
              {education.map((item) => (
                <li key={item.title.en}>
                  {item.title[locale]}
                  <span>{`${item.institution} · ${item.status[locale]}`}</span>
                </li>
              ))}
              <li>
                {t.languages}
                <span>{languages[locale]}</span>
              </li>
            </ul>
          </div>
          <div>
            <h2 className={`type-display ${styles.small}`}>{t.facts}</h2>
            <ul>
              {facts[locale].map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
        </section>
      </article>
      <ContactBlock locale={locale} />
    </>
  );
}
