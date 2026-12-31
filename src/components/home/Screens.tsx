import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { shots } from "@/content/shots";
import { CurtainLink } from "@/components/chrome/Curtain";
import { Screen } from "@/components/shots/Screen";
import { matStyle, projectItems } from "@/components/work/items";
import { Name } from "@/components/work/Name";
import styles from "./screens.module.css";

/** The projects at work: the main screen of each one that has pictures, on its colour. */
export function Screens({ locale }: { locale: Locale }) {
  const { home } = getDictionary(locale);
  const items = projectItems(locale).filter(({ slug }) => shots[slug]);
  return (
    <section aria-labelledby="screens-title" className={styles.screens}>
      <div className={styles.head}>
        <h2 id="screens-title" className={`type-display ${styles.title}`}>
          {home.screens}
        </h2>
        <p>{home.sample}</p>
      </div>
      <ul className={styles.grid}>
        {items.map((item) => (
          <li key={item.slug} className={styles.card} style={matStyle(item)}>
            <h3 className={`type-display ${styles.name}`}>
              <CurtainLink href={item.href} label={item.name}>
                <Name>{item.name}</Name> <span aria-hidden>→</span>
              </CurtainLink>
            </h3>
            <p className={styles.tagline}>{item.tagline}</p>
            <Screen
              shot={shots[item.slug]![0]!}
              locale={locale}
              sizes="(min-width: 64rem) 62vw, 150vw"
              className={styles.shot}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
