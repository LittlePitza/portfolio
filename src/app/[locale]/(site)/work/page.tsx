import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { CurtainLink } from "@/components/chrome/Curtain";
import { Model } from "@/components/machine/Model";
import { ContactBlock } from "@/components/site/ContactBlock";
import { matStyle, projectItems } from "@/components/work/items";
import { Name } from "@/components/work/Name";
import styles from "@/components/work/projects.module.css";
import { localizedPageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/work">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getDictionary(locale);
  return localizedPageMetadata({ locale, path: "/work", title: t.work.title, description: t.work.description });
}

/** The six at once, to compare them and go straight to one. */
export default async function ProjectsPage({ params }: PageProps<"/[locale]/work">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <header className={styles.head}>
        <h1 className={`type-display ${styles.title}`}>{t.work.title}</h1>
        <p>{t.work.lead}</p>
      </header>
      <ul className={styles.grid}>
        {projectItems(locale).map((item, index) => (
          <li key={item.slug} data-item className={styles.card} style={matStyle(item)}>
            <h2 className={`type-display ${styles.name}`}>
              <CurtainLink href={item.href} label={item.name}>
                <Name>{item.name}</Name>
              </CurtainLink>
            </h2>
            <p className={styles.tagline}>{item.tagline}</p>
            <p className={styles.facts}>
              {item.category}
              <br />
              {`${item.launch} · ${item.status}`}
            </p>
            <div className={styles.art}>
              <Model slug={item.slug} alt="" priority={index < 3} sizes="(min-width: 90rem) 28vw, (min-width: 48rem) 42vw, 80vw" />
            </div>
          </li>
        ))}
      </ul>
      <ContactBlock locale={locale} />
    </>
  );
}
