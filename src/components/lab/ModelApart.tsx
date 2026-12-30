"use client";

import { useEffect, useRef } from "react";
import { matches, MQ } from "@/lib/motion";
import places from "./places.json";
import styles from "./case.module.css";

const FRAMES = 13;
/** Where the picture's middle is, in screens from the top, when it is whole and when it is apart. */
const WHOLE_AT = 0.92;
const APART_AT = 0.5;

interface Props {
  slug: string;
  alt: string;
  /** The parts the legend names, in its order. */
  parts: readonly string[];
}

const src = (slug: string, index: number) => `/models/${slug}/apart/${String(index).padStart(2, "0")}.webp`;

/**
 * The machine coming apart as it reaches the middle of the screen, one rendered frame per
 * step of the scroll. The picture underneath is the last frame, numbered like the legend: it
 * is what stays without scripts or with reduced motion.
 */
export function ModelApart({ slug, alt, parts }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const place = (places as Record<string, Record<string, number[]>>)[slug];

  useEffect(() => {
    const el = root.current;
    const ctx = el?.querySelector("canvas")?.getContext("2d");
    if (!el || !ctx || !matches(MQ.motion)) return;
    let frames: HTMLImageElement[] = [];
    let drawn = -1;
    let raf = 0;

    const paint = () => {
      raf = 0;
      if (frames.length === 0) return;
      const box = el.getBoundingClientRect();
      const middle = (box.top + box.height / 2) / window.innerHeight;
      const progress = Math.max(0, Math.min(1, (WHOLE_AT - middle) / (WHOLE_AT - APART_AT)));
      const index = Math.round(progress * (FRAMES - 1));
      el.toggleAttribute("data-apart", index >= FRAMES - 2);
      const frame = frames[index];
      if (index === drawn || !frame?.complete || frame.naturalWidth === 0) return;
      drawn = index;
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.drawImage(frame, 0, 0, ctx.canvas.width, ctx.canvas.height);
      el.dataset.scrub = "on";
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    // The frames wait until the section is a screen away.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        frames = Array.from({ length: FRAMES }, (_, index) => {
          const image = new Image();
          image.onload = wake;
          image.src = src(slug, index);
          return image;
        });
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(el);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [slug]);

  return (
    <div ref={root} className={styles.machine}>
      {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
      <img src={src(slug, FRAMES - 1)} width={1120} height={980} alt={alt} loading="lazy" decoding="async" />
      <canvas width={1120} height={980} aria-hidden />
      {parts.map((part, index) => {
        const at = place?.[part];
        return (
          at && (
            <span
              key={part}
              aria-hidden
              data-mark={index + 1}
              className={styles.mark}
              style={{ left: `${at[0]! * 100}%`, top: `${at[1]! * 100}%` }}
            >
              {index + 1}
            </span>
          )
        );
      })}
    </div>
  );
}
