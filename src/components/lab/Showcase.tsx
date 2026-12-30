"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { matStyle, type LabItem } from "./items";
import lab from "./lab.module.css";
import styles from "./showcase.module.css";

interface Props {
  items: readonly LabItem[];
  label: string;
  /** The panels, drawn on the server: one `[data-panel]` per item, in order. */
  children: ReactNode;
}

/** Where the stack starts sticking, and how far one panel is from the next. */
function measure(list: HTMLElement | null) {
  const first = list?.querySelector<HTMLElement>("[data-panel]");
  if (!list || !first) return null;
  return {
    start: list.getBoundingClientRect().top + window.scrollY - (Number.parseFloat(getComputedStyle(first).top) || 0),
    step: first.offsetHeight + (Number.parseFloat(getComputedStyle(list).rowGap) || 0),
  };
}

/**
 * Proposal A's stack: each panel sticks under the bar and the next one slides over it. The
 * dock says where you are and jumps to any of them. Scrolling stays the browser's own; this
 * only reads it, to shrink the panel being covered (`--p`, 0 to 1) and to move the dock.
 */
export function Showcase({ items, label, children }: Props) {
  const stack = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [isOver, setIsOver] = useState(false);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const list = stack.current;
      const place = measure(list);
      if (!place || !list) return;
      const position = (window.scrollY - place.start) / place.step;
      list.querySelectorAll<HTMLElement>("[data-panel]").forEach((panel, index) => {
        const covered = Math.max(0, Math.min(1, position - index));
        panel.style.setProperty("--p", covered.toFixed(3));
        // Fully covered: nothing in it needs to keep moving.
        panel.toggleAttribute("data-off", covered === 1);
      });
      setActive(Math.max(0, Math.min(items.length - 1, Math.round(position))));
      setIsOver(position > items.length - 0.95);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    // Every panel sticks, so the browser cannot find one by its hash on its own.
    const linked = items.findIndex((item) => `#${item.slug}` === window.location.hash);
    const place = linked < 0 ? null : measure(stack.current);
    if (place) window.scrollTo({ top: place.start + linked * place.step, behavior: "instant" });
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [items]);

  // The current name stays in sight where the dock is wider than the phone.
  useEffect(() => {
    const row = dock.current;
    const link = row?.children[active] as HTMLElement | undefined;
    if (!row || !link) return;
    row.scrollTo({
      left: link.offsetLeft - (row.clientWidth - link.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });
  }, [active]);

  const jump = (index: number) => {
    const place = measure(stack.current);
    if (!place) return;
    window.scrollTo({
      top: place.start + index * place.step,
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });
  };

  return (
    <>
      <div ref={stack} className={styles.stack}>
        {children}
      </div>
      <nav ref={dock} aria-label={label} className={`${lab.dock} ${styles.dock}`} data-away={isOver || undefined} inert={isOver}>
        {items.map((item, index) => (
          <a
            key={item.slug}
            href={`#${item.slug}`}
            aria-current={index === active ? "true" : undefined}
            style={matStyle(item)}
            onClick={(event) => {
              event.preventDefault();
              jump(index);
            }}
          >
            <i aria-hidden />
            {item.name}
          </a>
        ))}
      </nav>
    </>
  );
}
