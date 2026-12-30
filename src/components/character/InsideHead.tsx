"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import type { HeadIcon } from "@/content/head";
import { Portrait } from "./Portrait";
import styles from "./insideHead.module.css";

export interface HeadItemView {
  icon: HeadIcon;
  title: string;
  story: string;
  signature: string;
}

interface Props {
  items: readonly HeadItemView[];
  labels: { question: string; hint: string; open: string; shut: string; close: string; alt: string };
}

/** Where each object ends, as shares of the scene from its middle, and how much it leans. */
const SPOTS = [
  [-0.4, -0.02, -10],
  [-0.46, -0.24, 8],
  [-0.39, -0.41, -6],
  [0.3, -0.4, 9],
  [0.47, -0.25, -8],
  [0.45, -0.06, 10],
  [0.41, 0.13, -9],
] as const;

const src = (icon: HeadIcon) => `/character/objects/${icon}.webp`;

/**
 * The portrait that answers its question: pressing him makes the top of his head spring up, and
 * what he has in it comes out. Each object is a button with a story. Escape or a second press
 * shuts it and gives the focus back.
 */
export function InsideHead({ items, labels }: Props) {
  const [open, setOpen] = useState(false);
  const [card, setCard] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const face = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();
  const objectsId = useId();
  const current = card === null ? null : items[card];

  useEffect(() => {
    if (card === null) return;
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    return () => {
      element.close();
      opener.current?.focus({ preventScroll: true });
    };
  }, [card]);

  // Escape shuts the head from anywhere, but leaves an open story to its own dialog.
  useEffect(() => {
    if (!open || card !== null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || document.querySelector("dialog[open]")) return;
      setOpen(false);
      face.current?.focus({ preventScroll: true });
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, card]);

  return (
    <div className={styles.scene} data-open={open}>
      <Portrait alt={labels.alt} open={open} opens priority className={styles.portrait} />
      <button
        ref={face}
        type="button"
        className={styles.face}
        aria-label={open ? labels.shut : labels.open}
        aria-expanded={open}
        aria-controls={objectsId}
        onClick={() => setOpen(!open)}
      />
      <ul id={objectsId} inert={!open} className={styles.objects}>
        {items.map((item, index) => {
          const [x, y, lean] = SPOTS[index % SPOTS.length]!;
          return (
            <li key={item.icon} style={{ "--x": x, "--y": y, "--lean": `${lean}deg`, "--i": index } as CSSProperties}>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={(event) => {
                  opener.current = event.currentTarget;
                  setCard(index);
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
                <img src={src(item.icon)} width={256} height={256} alt="" loading="lazy" draggable={false} />
                <span>{item.title}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className={styles.question} aria-live="polite">
        {open ? labels.hint : labels.question}
      </p>

      <noscript>
        <ul className={styles.plain}>
          {items.map((item) => (
            <li key={item.icon}>
              {item.title}: {item.story}
            </li>
          ))}
        </ul>
      </noscript>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={titleId}
        onCancel={() => setCard(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setCard(null);
        }}
      >
        {current && (
          <div className={styles.story}>
            {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
            <img src={src(current.icon)} width={256} height={256} alt="" />
            <h3 id={titleId} className="type-display">
              {current.title}
            </h3>
            <p>{current.story}</p>
            <p className={styles.signature}>{current.signature}</p>
            <button type="button" className="button" onClick={() => setCard(null)}>
              {labels.close}
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}
