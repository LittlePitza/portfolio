"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { angleTo, turnTo } from "@/components/character/aim";
import { Perilla } from "@/components/character/Perilla";
import { CurtainLink } from "@/components/chrome/Curtain";
import { Machine } from "@/components/machine/Machine";
import { matStyle, type ProjectItem } from "@/components/work/items";
import { Name } from "@/components/work/Name";
import { prefersReducedMotion } from "@/lib/motion";
import styles from "./selector.module.css";

interface Props {
  items: readonly ProjectItem[];
  /** The page's heading: who this is. */
  title: string;
  label: string;
  open: string;
  /** Read out after a touch that only chooses; `{name}` and `{tagline}` are the project's. */
  chosen: string;
}

/** How long a swipe that a name started is left alone before the scroll decides again. */
const SETTLE_MS = 700;
/** How far into a name the quiff points, in letters of its size. */
const INTO_NAME = 1.5;
/** How far a press on the knob may move, in pixels, before it is a turn. */
const SLACK = 6;

/** The names follow the rim of the dial: each one starts further in than the one above. */
const onRim = (index: number, count: number) =>
  ({ "--in": (1 - Math.sqrt(1 - (index / count) ** 2)).toFixed(3) }) as CSSProperties;

/**
 * Home: a list of names around a knob, and one stage. Pointing at a name, or reaching it with the
 * keyboard, brings its machine, floods the screen with its colour and turns Perilla until his
 * quiff points at it; pressing it opens the project. He can be turned too, by dragging him, and a
 * press moves him to the next. On a phone the machines are a row to swipe, and the first touch on
 * a name selects it. Without scripts it is a list of links, each with its description.
 */
export function Selector({ items, title, label, open, chosen }: Props) {
  const [active, setActive] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const stage = useRef<HTMLDivElement>(null);
  const settling = useRef(0);
  /** Whether the press that is under way began on a name that was not the current one. */
  const selectsOnly = useRef(false);
  const list = useRef<HTMLUListElement>(null);
  const knob = useRef<HTMLDivElement>(null);
  /** Where each name is from the middle of the knob, in degrees. */
  const angles = useRef<number[]>([]);
  const turning = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  // The quiff goes to the current name, and the dots of the dial to all of them.
  useEffect(() => {
    const aim = () => {
      const perilla = knob.current?.querySelector<HTMLElement>("[data-perilla]");
      const names = list.current?.querySelectorAll<HTMLElement>("[data-name]");
      if (!perilla || !names) return;
      angles.current = Array.from(names, (name) => {
        const box = name.getBoundingClientRect();
        const letter = parseFloat(getComputedStyle(name).fontSize);
        return angleTo(perilla, box.left + letter * INTO_NAME, box.top + box.height / 2);
      });
      knob.current!.querySelectorAll<HTMLElement>("[data-dot]").forEach((dot, index) => {
        dot.style.setProperty("--at", `${(-angles.current[index]!).toFixed(1)}deg`);
      });
      turnTo(perilla, angles.current[active]!);
    };
    aim();
    void document.fonts.ready.then(aim);
    window.addEventListener("resize", aim);
    return () => window.removeEventListener("resize", aim);
  }, [active]);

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

  const onKnobMove = (event: PointerEvent<HTMLDivElement>) => {
    const press = turning.current;
    const perilla = knob.current?.querySelector<HTMLElement>("[data-perilla]");
    if (!press || !perilla) return;
    if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > SLACK) press.moved = true;
    if (!press.moved) return;
    const angle = angleTo(perilla, event.clientX, event.clientY);
    const away = angles.current.map((name) => Math.abs(((name - angle + 540) % 360) - 180));
    const nearest = away.indexOf(Math.min(...away));
    if (nearest >= 0 && nearest !== active) select(nearest);
  };

  const onKnobUp = () => {
    if (turning.current && !turning.current.moved) select((active + 1) % items.length);
    turning.current = null;
  };

  return (
    <section className={styles.screen} style={matStyle(items[active]!)}>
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
        <h1 className={styles.title}>{title}</h1>
        <nav aria-label={label}>
          <ul ref={list} className={styles.names} onKeyDown={onKeyDown}>
            {items.map((item, index) => (
              <li key={item.slug} data-active={index === active || undefined} style={onRim(index, items.length)}>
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
        {/* The names beside it do the same with the keyboard, so to a screen reader it is a drawing. */}
        <div
          ref={knob}
          aria-hidden
          className={styles.knob}
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            turning.current = { x: event.clientX, y: event.clientY, moved: false };
          }}
          onPointerMove={onKnobMove}
          onPointerUp={onKnobUp}
          onPointerCancel={() => {
            turning.current = null;
          }}
        >
          {items.map((item, index) => (
            <i key={item.slug} data-dot data-on={index === active || undefined} />
          ))}
          <Perilla className={styles.perilla} />
        </div>
        <p role="status" className="sr-only">
          {announcement}
        </p>
      </div>
    </section>
  );
}
