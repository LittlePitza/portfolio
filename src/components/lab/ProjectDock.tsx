import { CurtainLink } from "@/components/chrome/Curtain";
import { matStyle, type LabItem } from "./items";
import styles from "./lab.module.css";

interface Props {
  items: readonly LabItem[];
  label: string;
  /** The project on screen. */
  current: string;
}

/** All the projects at the foot of a case page: from any one to any other in one press. */
export function ProjectDock({ items, label, current }: Props) {
  return (
    <nav aria-label={label} className={styles.dock}>
      {items.map((item) => (
        <CurtainLink
          key={item.slug}
          href={item.href}
          label={item.name}
          aria-current={item.slug === current ? "page" : undefined}
          style={matStyle(item)}
        >
          <i aria-hidden />
          {item.name}
        </CurtainLink>
      ))}
    </nav>
  );
}
