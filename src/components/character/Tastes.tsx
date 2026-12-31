"use client";

import { useId, useState, type CSSProperties } from "react";
import { Bust } from "./Bust";
import styles from "./tastes.module.css";

export interface TasteView {
  id: string;
  title: string;
  story: string;
}

interface Props {
  items: readonly TasteView[];
  labels: { title: string; alt: string };
}

/** It opens on the one straight over his head. */
const FIRST = 3;
/** Degrees between one stop and the next. */
const STEP = 25;

/**
 * What he likes, in an arc over his head: pressing one makes him look at it and tells its story.
 * On a phone they are a few rows over him.
 */
export function Tastes({ items, labels }: Props) {
  const [current, setCurrent] = useState(FIRST);
  const storyId = useId();
  const item = items[current]!;

  return (
    <div className={styles.tastes}>
      <ul aria-label={labels.title} className={styles.stops}>
        {items.map((stop, index) => {
          const angle = ((index - (items.length - 1) / 2) * STEP * Math.PI) / 180;
          const place = {
            "--x": Math.sin(angle).toFixed(4),
            "--y": Math.cos(angle).toFixed(4),
            "--side": Math.sign(Math.round(Math.sin(angle) * 100)),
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
      <Bust
        alt={labels.alt}
        lookAt={`.${styles.stops} [aria-pressed='true']`}
        glance={current}
        className={styles.him}
      />
      <div id={storyId} aria-live="polite" className={styles.story}>
        <div key={item.id}>
          <p className={`type-display ${styles.name}`}>{item.title}</p>
          <p>{item.story}</p>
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
