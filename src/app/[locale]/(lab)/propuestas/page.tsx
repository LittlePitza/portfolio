import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { projects } from "@/content/projects";
import { CurtainLink } from "@/components/chrome/Curtain";
import { labCopy, labPath, variants } from "@/components/lab/variants";
import lab from "@/components/lab/lab.module.css";
import styles from "@/components/lab/overview.module.css";

export async function generateMetadata({ params }: PageProps<"/[locale]/propuestas">): Promise<Metadata> {
  const { locale } = await params;
  return hasLocale(locale) ? { title: labCopy[locale].proposals } : {};
}

/** The three proposals side by side, each with a sketch of how its screen is laid out. */
export default async function ProposalsPage({ params }: PageProps<"/[locale]/propuestas">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const copy = labCopy[locale];
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <h1 className={`${lab.display} ${styles.title}`}>{copy.lead}</h1>
      <ul className={styles.cards}>
        {variants.map(({ id, name, idea }) => (
          <li key={id} className={styles.card}>
            <div aria-hidden data-sketch={id} className={styles.sketch}>
              {projects.map(({ slug, color }) => (
                <i key={slug} style={{ background: color }} />
              ))}
            </div>
            <h2 className={`${lab.display} ${styles.name}`}>
              <CurtainLink href={labPath(locale, id)} label={name[locale]}>
                {id.toUpperCase()}. {name[locale]}
              </CurtainLink>
            </h2>
            <p>{idea[locale]}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
