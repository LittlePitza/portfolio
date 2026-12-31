"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { CurtainLink } from "@/components/chrome/Curtain";
import { Machine } from "@/components/machine/Machine";
import { matStyle, type ProjectItem } from "@/components/work/items";
import { Name } from "@/components/work/Name";
import { prefersReducedMotion } from "@/lib/motion";
import { PushedName, type Pusher } from "./PushedName";
import styles from "./selector.module.css";

interface Props {
  items: readonly ProjectItem[];
  /** Who this is, what he does, for whom, and the way to write to him. */
  who: string;
  title: string;
  offer: string;
  write: { href: string; label: string; text: string };
  label: string;
  open: string;
  /** Read out after a touch that only chooses; `{name}` and `{tagline}` are the project's. */
  chosen: string;
}

/** How long a swipe that a name started is left alone before the scroll decides again. */
const SETTLE_MS = 700;

/**
 * The first screen: what he does and how to write to him, then the projects as a list of names, one
 * stage and, at the foot, Luis pushing the name of the current one.
 * Pointing at a name, or reaching it with the keyboard, brings its machine, floods the screen with
 * its colour and makes him push the old name out; pressing it opens the project. On a phone the
 * machines are a row to swipe, and the first touch on a name selects it. Without scripts it is a
 * list of links, each with its description.
 */
export function Selector({ items, who, title, offer, write, label, open, chosen }: Props) {
  const [active, setActive] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const stage = useRef<HTMLDivElement>(null);
  const settling = useRef(0);
  /** Whether the press that is under way began on a name that was not the current one. */
  const selectsOnly = useRef(false);
  const pusher = useRef<Pusher>(null);

  useEffect(() => pusher.current?.bring(active), [active]);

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
    const last = items.length - 1;
    const to = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: last }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const names = event.currentTarget.querySelectorAll<HTMLAnchorElement>("[data-name]");
    names[(to + items.length) % items.length]?.focus();
  };

  const onPointerDown = (event: PointerEvent, index: number) => {
    selectsOnly.current = event.pointerType !== "mouse" && index !== active;
  };

  return (
    <section className={styles.screen} style={matStyle(items[active]!)}>
      <header className={styles.pitch}>
        <p className={styles.who}>{who}</p>
        <h1 className={`type-display ${styles.title}`}>{title}</h1>
        <p className={styles.offer}>{offer}</p>
        <CurtainLink href={write.href} label={write.label} className="button">
          {write.text} <span aria-hidden>→</span>
        </CurtainLink>
      </header>

      <div ref={stage} className={styles.stage} onScroll={onSwipe}>
        {items.map((item, index) => (
          <div
            key={item.slug}
            id={`machine-${item.slug}`}
            className={styles.slide}
            data-off={index !== active || undefined}
            data-side={index < active ? "before" : index > active ? "after" : undefined}
          >
            <Machine slug={item.slug} alt={item.alt} />
          </div>
        ))}
      </div>

      <div className={styles.side}>
        <nav aria-label={label}>
          <ul className={styles.names} onKeyDown={onKeyDown}>
            {items.map((item, index) => (
              <li key={item.slug} data-active={index === active || undefined}>
                <CurtainLink
                  href={item.href}
                  label={item.name}
                  data-name
                  data-plate-of={`machine-${item.slug}`}
                  className={`type-display ${styles.name}`}
                  onPointerDown={(event) => onPointerDown(event, index)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") select(index);
                  }}
                  onFocus={() => select(index)}
                  onClick={(event) => {
                    if (selectsOnly.current) {
                      event.preventDefault();
                      // A touch does not always bring the focus with it: Safari gives none to a link.
                      select(index);
                      setAnnouncement(chosen.replace("{name}", item.name).replace("{tagline}", item.tagline));
                    }
                    selectsOnly.current = false;
                  }}
                >
                  <Name>{item.name}</Name>
                </CurtainLink>
                <div className={styles.about}>
                  <p className={styles.tagline}>{item.tagline}</p>
                  <p className={styles.summary}>{item.summary}</p>
                  {/* The name beside it is the same link, so the keyboard stops only once. */}
                  <CurtainLink
                    href={item.href}
                    label={item.name}
                    tabIndex={-1}
                    aria-label={`${open}: ${item.name}`}
                    data-plate-of={`machine-${item.slug}`}
                    className="button"
                  >
                    {open} <span aria-hidden>→</span>
                  </CurtainLink>
                </div>
              </li>
            ))}
          </ul>
        </nav>
        <p role="status" className="sr-only">
          {announcement}
        </p>
      </div>
      <PushedName ref={pusher} items={items} />
    </section>
  );
}
