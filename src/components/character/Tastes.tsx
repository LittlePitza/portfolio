"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { angleTo, turnTo } from "./aim";
import { Perilla } from "./Perilla";
import styles from "./tastes.module.css";

export interface TasteView {
  id: string;
  title: string;
  story: string;
  signature: string;
}

interface Props {
  items: readonly TasteView[];
  labels: { title: string; alt: string };
}

/** The dial opens on the one straight up. */
const FIRST = 3;
/** Degrees between one stop and the next. */
const STEP = 22;

/**
 * What he likes, on a dial: the stops sit around his head, and pressing one turns the quiff to it
 * and tells its story. On a phone the stops are a few rows over him, and he points at them there.
 */
export function Tastes({ items, labels }: Props) {
  const [current, setCurrent] = useState(FIRST);
  const root = useRef<HTMLDivElement>(null);
  const storyId = useId();
  const item = items[current]!;

  useEffect(() => {
    const aim = () => {
      const perilla = root.current?.querySelector<HTMLElement>("[data-perilla]");
      const stop = root.current?.querySelector("[aria-pressed='true']")?.getBoundingClientRect();
      if (!perilla || !stop) return;
      turnTo(perilla, angleTo(perilla, stop.left + stop.width / 2, stop.top + stop.height / 2), true);
    };
    aim();
    window.addEventListener("resize", aim);
    return () => window.removeEventListener("resize", aim);
  }, [current]);

  return (
    <div ref={root} className={styles.dial}>
      <ul aria-label={labels.title} className={styles.stops}>
        {items.map((stop, index) => {
          const angle = ((index - (items.length - 1) / 2) * STEP * Math.PI) / 180;
          const side = Math.sign(Math.round(Math.sin(angle) * 100));
          const place = {
            "--x": Math.sin(angle).toFixed(4),
            "--y": Math.cos(angle).toFixed(4),
            "--side": side,
          } as CSSProperties;
          return (
            <li key={stop.id} style={place}>
              <button
                type="button"
                aria-pressed={index === current}
                aria-controls={storyId}
                onClick={() => setCurrent(index)}
              >
                {stop.title}
              </button>
            </li>
          );
        })}
      </ul>
      <Perilla bust alt={labels.alt} className={styles.perilla} />
      <div id={storyId} aria-live="polite" className={styles.story}>
        <div key={item.id}>
          <h2 className="type-display">{item.title}</h2>
          <p>{item.story}</p>
          <p className={styles.signature}>{item.signature}</p>
        </div>
      </div>
      <noscript>
        <ul className={styles.plain}>
          {items.map((stop) => (
            <li key={stop.id}>
              {stop.title}: {stop.story}
            </li>
          ))}
        </ul>
      </noscript>
    </div>
  );
}
