"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { CurtainLink } from "@/components/chrome/Curtain";
import { prefersReducedMotion } from "@/lib/motion";
import { matStyle, type LabItem } from "./items";
import { Model } from "./Model";
import { Name } from "./Name";
import lab from "./lab.module.css";
import styles from "./selector.module.css";

interface Props {
  items: readonly LabItem[];
  label: string;
  open: string;
}

/** How long a swipe that a name started is left alone before the scroll decides again. */
const SETTLE_MS = 700;

/**
 * Proposal C: a list of names and one stage. Pointing at a name, or reaching it with the
 * keyboard, brings its machine and floods the screen with its colour; pressing it opens the
 * project. On a phone the machines are a row to swipe, and the first tap on a name selects it.
 */
export function Selector({ items, label, open }: Props) {
  const [active, setActive] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const settling = useRef(0);
  /** Whether the press that is under way began on a name that was not the current one. */
  const selectsOnly = useRef(false);
  const current = items[active]!;

  useEffect(() => () => window.clearTimeout(settling.current), []);

  const isRow = () => {
    const row = stage.current;
    return row !== null && row.scrollWidth > row.clientWidth + 1;
  };

  const select = (index: number) => {
    setActive(index);
    const row = stage.current;
    if (!row || !isRow()) return;
    window.clearTimeout(settling.current);
    settling.current = window.setTimeout(() => {
      settling.current = 0;
    }, SETTLE_MS);
    row.scrollTo({ left: index * row.clientWidth, behavior: prefersReducedMotion() ? "instant" : "smooth" });
  };

  const onSwipe = () => {
    const row = stage.current;
    if (!row || settling.current || !isRow()) return;
    setActive(Math.max(0, Math.min(items.length - 1, Math.round(row.scrollLeft / row.clientWidth))));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const links = event.currentTarget.querySelectorAll<HTMLAnchorElement>("a");
    links[(active + step + items.length) % items.length]?.focus();
  };

  return (
    <section className={styles.screen} style={matStyle(current)}>
      <div ref={stage} className={styles.stage} onScroll={onSwipe}>
        {items.map((item, index) => (
          <div
            key={item.slug}
            id={`machine-${item.slug}`}
            className={styles.slide}
            data-off={index !== active || undefined}
            data-side={index < active ? "before" : index > active ? "after" : undefined}
          >
            <Model slug={item.slug} alt={item.alt} priority={index === 0} sizes="(min-width: 64rem) 62vw, 110vw" />
          </div>
        ))}
      </div>

      <div className={styles.side}>
        <nav aria-label={label}>
          <ul className={styles.names} onKeyDown={onKeyDown}>
            {items.map((item, index) => (
              <li key={item.slug}>
                <CurtainLink
                  href={item.href}
                  label={item.name}
                  data-plate-of={`machine-${item.slug}`}
                  data-active={index === active || undefined}
                  className={`${lab.display} ${styles.name}`}
                  onPointerDown={(event) => {
                    selectsOnly.current = event.pointerType !== "mouse" && index !== active;
                  }}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") select(index);
                  }}
                  onFocus={() => select(index)}
                  onClick={(event) => {
                    if (selectsOnly.current) event.preventDefault();
                    selectsOnly.current = false;
                  }}
                >
                  <Name>{item.name}</Name>
                </CurtainLink>
              </li>
            ))}
          </ul>
        </nav>
        <div key={current.slug} className={styles.about}>
          <p className={styles.tagline}>{current.tagline}</p>
          <p className={styles.summary}>{current.summary}</p>
          <CurtainLink
            href={current.href}
            label={current.name}
            data-plate-of={`machine-${current.slug}`}
            className={lab.open}
          >
            {open} <span aria-hidden>→</span>
          </CurtainLink>
        </div>
      </div>
    </section>
  );
}
