import { CurtainLink } from "@/components/chrome/Curtain";
import { matStyle, type LabItem } from "./items";
import { Model } from "./Model";
import { Name } from "./Name";
import lab from "./lab.module.css";
import styles from "./showcase.module.css";

/** One project at full size: its name and what it is on the left, the machine on the right. */
export function ShowcasePanel({ item, index, open }: { item: LabItem; index: number; open: string }) {
  const [figure] = item.numbers;
  return (
    <article id={item.slug} data-panel data-item className={styles.panel} style={matStyle(item)}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <p className={styles.kind}>{item.category}</p>
          <h2 className={`${lab.display} ${styles.name}`}>
            <CurtainLink href={item.href} label={item.name} className={styles.link}>
              <Name>{item.name}</Name>
            </CurtainLink>
          </h2>
          <p className={styles.summary}>{item.summary}</p>
          <p className={styles.tagline}>{item.tagline}</p>
          <div className={styles.foot}>
            <span className={lab.open} aria-hidden>
              {open} <span>→</span>
            </span>
            {figure && (
              <p className={styles.figure}>
                <b>{figure.value}</b> {figure.label}
              </p>
            )}
          </div>
        </div>
        <div className={styles.art}>
          <Model slug={item.slug} alt={item.alt} priority={index === 0} />
        </div>
      </div>
    </article>
  );
}
