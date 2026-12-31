"use client";

import { useEffect, useRef } from "react";
import { CurtainLink } from "@/components/chrome/Curtain";
import { matStyle, type ProjectItem } from "./items";
import styles from "./dock.module.css";

interface Props {
  items: readonly ProjectItem[];
  label: string;
  /** The project on screen. */
  current: string;
}

/** All the projects at the foot of a case page: from any one to any other in one press. */
export function ProjectDock({ items, label, current }: Props) {
  const row = useRef<HTMLElement>(null);

  // On a phone the row is wider than the screen: it opens on the current project.
  useEffect(() => {
    const el = row.current;
    const link = el?.querySelector<HTMLElement>("[aria-current]");
    if (el && link) el.scrollLeft = link.offsetLeft - (el.clientWidth - link.offsetWidth) / 2;
  }, [current]);

  return (
    <nav ref={row} data-dock aria-label={label} className={styles.dock}>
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
