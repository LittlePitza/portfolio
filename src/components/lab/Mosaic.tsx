import { CurtainLink } from "@/components/chrome/Curtain";
import { matStyle, type LabItem } from "./items";
import { Model } from "./Model";
import { Name } from "./Name";
import lab from "./lab.module.css";
import styles from "./mosaic.module.css";

/** Projects per row on a wide screen. */
const PER_ROW = 2;

/**
 * Proposal B: the six projects in three rows of two. The tile under the pointer takes room
 * from its neighbour (flex-grow), so the row answers without anything leaving its place. A
 * line of names above opens any of them without scrolling.
 */
export function Mosaic({ items, label }: { items: readonly LabItem[]; label: string }) {
  const rows = Array.from({ length: Math.ceil(items.length / PER_ROW) }, (_, row) =>
    items.slice(row * PER_ROW, (row + 1) * PER_ROW),
  );
  return (
    <>
      <nav aria-label={label} className={styles.names}>
        {items.map((item) => (
          <CurtainLink key={item.slug} href={item.href} label={item.name} style={matStyle(item)}>
            <i aria-hidden />
            {item.name}
          </CurtainLink>
        ))}
      </nav>
      <div className={styles.rows}>
        {rows.map((row, rowIndex) => (
          <div key={row[0]!.slug} className={styles.row}>
            {row.map((item) => (
              <article key={item.slug} data-item className={styles.tile} style={matStyle(item)}>
                <div className={styles.head}>
                  <h2 className={`${lab.display} ${styles.name}`}>
                    <CurtainLink href={item.href} label={item.name} className={styles.link}>
                      <Name>{item.name}</Name>
                    </CurtainLink>
                  </h2>
                  <span aria-hidden className={styles.arrow}>
                    ↗
                  </span>
                  <p className={styles.tagline}>{item.tagline}</p>
                </div>
                <div className={styles.art}>
                  <Model
                    slug={item.slug}
                    alt={item.alt}
                    priority={rowIndex === 0}
                    sizes="(min-width: 64rem) 50vw, 110vw"
                  />
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
