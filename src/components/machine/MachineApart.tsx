"use client";

import { useEffect, useRef } from "react";
import { matches, MQ } from "@/lib/motion";
import { drawings } from "./drawings";
import styles from "./machine.module.css";

/** Where the drawing's middle is, in screens from the top, when it is whole and when it is apart. */
const WHOLE_AT = 0.92;
const APART_AT = 0.52;

/**
 * The machine coming apart as it reaches the middle of the screen, its parts numbered like the
 * legend beside it. Without scripts or with reduced motion it is simply apart.
 */
export function MachineApart({ slug, alt }: { slug: string; alt: string }) {
  const root = useRef<HTMLDivElement>(null);
  const Drawing = drawings[slug]!;

  useEffect(() => {
    const el = root.current;
    if (!el || !matches(MQ.motion)) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const box = el.getBoundingClientRect();
      const middle = (box.top + box.height / 2) / window.innerHeight;
      const progress = Math.max(0, Math.min(1, (WHOLE_AT - middle) / (WHOLE_AT - APART_AT)));
      el.style.setProperty("--apart", (1 - (1 - progress) ** 3).toFixed(3));
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, []);

  return (
    <div ref={root} data-off className={`${styles.machine} ${styles.apart}`}>
      <svg viewBox="-150 -170 1100 870" role="img" aria-label={alt}>
        <Drawing />
      </svg>
    </div>
  );
}
