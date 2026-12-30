"use client";

import { useEffect, useRef } from "react";
import { matches, MQ } from "@/lib/motion";
import styles from "./portrait.module.css";

const BASE = "/character";
/** The whole picture, and the part of it each set of frames covers, in its own pixels. */
const SIZE = { width: 920, height: 1220 };
const HEAD = { x: 147, y: 244, width: 625, height: 714 };
const EYES = { x: 184, y: 464, width: 552, height: 268 };
const TOP = { x: 92, y: 0, width: 736, height: 958 };

/** He looks from side to side in 13 steps, on three heights: up, ahead and down. */
const TURNS = 13;
const AHEAD = 6;
const LEVEL = 1;
const OPEN_FRAMES = 12;

/** Seconds a frame of the lid holds, going up and coming down. */
const LIFT_S = 0.055;
const SHUT_S = 0.028;
const BLINK_MS = 110;
/** Between one blink and the next, at least and at most. */
const REST_MS = [2400, 6200] as const;
/** How much of the way to where he is looking the head covers on each frame. */
const FOLLOW = 0.13;

const pad = (value: number) => String(value).padStart(2, "0");
const picture = (path: string) => {
  const image = new Image();
  image.decoding = "async";
  image.src = `${BASE}/${path}.webp`;
  return image;
};
const isReady = (image: HTMLImageElement | undefined): image is HTMLImageElement =>
  image !== undefined && image.complete && image.naturalWidth > 0;

function savesData() {
  return (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
}

interface Props {
  alt: string;
  /** Whether the lid is up. */
  open?: boolean;
  /** Loads the lid's frames before they are asked for; a page where he never opens leaves it out. */
  opens?: boolean;
  priority?: boolean;
  className?: string;
}

/**
 * Luis in 3D (docs/05-personaje.md): modelled, lit and rendered ahead of time, like the
 * projects' machines. On a mouse he follows the pointer with his eyes and his head; everywhere he
 * blinks at uneven intervals, and with `open` the top of his head springs up. It works only while
 * he is on screen. The picture underneath is what stays without scripts, and with reduced motion
 * the two pictures, shut and open, simply change places.
 */
export function Portrait({ alt, open = false, opens = false, priority = false, className = "" }: Props) {
  const root = useRef<HTMLSpanElement>(null);
  const still = useRef<HTMLImageElement>(null);
  const setOpen = useRef<(open: boolean) => void>(() => {});

  useEffect(() => {
    const el = root.current;
    const base = still.current;
    const ctx = el?.querySelector("canvas")?.getContext("2d");
    if (!el || !base || !ctx) return;

    if (!matches(MQ.motion)) {
      const opened = opens ? picture("open-still") : null;
      setOpen.current = (isOpen) => {
        if (!opened) return;
        ctx.clearRect(0, 0, SIZE.width, SIZE.height);
        const show = () => {
          ctx.drawImage(opened, 0, 0, SIZE.width, SIZE.height);
          el.toggleAttribute("data-live", true);
        };
        if (!isOpen) el.removeAttribute("data-live");
        else if (opened.naturalWidth > 0) show();
        else opened.onload = show;
      };
      return;
    }

    const looks = matches(MQ.fine) && !savesData();
    const gaze: HTMLImageElement[][] = [];
    const blinks: HTMLImageElement[] = [];
    let lid: HTMLImageElement[] = [];
    let onScreen = false;
    let raf = 0;
    let timer = 0;
    let shutUntil = 0;
    /** Where the head is and where it is going: a step to the side, and a height. */
    let at = AHEAD;
    let level = LEVEL;
    let toTurn = AHEAD;
    let toLevel = LEVEL;
    /** The lid: the frame on show, -1 when shut, and the one it is going to. */
    let lift = -1;
    let toLift = -1;
    let liftedAt = 0;
    let box: DOMRect | null = null;

    const put = (image: HTMLImageElement, area: typeof HEAD, alpha = 1) => {
      ctx.globalAlpha = alpha;
      ctx.drawImage(image, area.x, area.y, area.width, area.height);
      ctx.globalAlpha = 1;
    };
    const clear = (area: typeof HEAD) => ctx.clearRect(area.x, area.y, area.width, area.height);

    const loadGaze = () => {
      if (blinks.length > 0) return;
      const turns = Array.from({ length: TURNS }, (_, index) => index);
      for (const index of turns) if (looks || index === AHEAD) blinks[index] = picture(`blink/${pad(index)}`);
      if (looks) for (const row of [LEVEL, 0, 2]) gaze[row] = turns.map((index) => picture(`gaze/${row}-${pad(index)}`));
    };
    const loadLid = () => {
      if (lid.length > 0) return;
      lid = Array.from({ length: OPEN_FRAMES }, (_, index) => {
        const image = picture(`open/${pad(index)}`);
        image.onload = wake;
        return image;
      });
    };

    const paint = (now: number) => {
      raf = 0;
      if (!isReady(base)) return;
      let isMoving = false;

      if (lift !== toLift) {
        isMoving = true;
        const step = toLift > lift ? 1 : -1;
        const next = lift + step;
        const isDue = now - liftedAt >= (step > 0 ? LIFT_S : SHUT_S) * 1000;
        if (isDue && (next < 0 || isReady(lid[next]))) {
          lift = next;
          liftedAt = now;
        }
      }

      ctx.clearRect(0, 0, SIZE.width, SIZE.height);
      ctx.drawImage(base, 0, 0, SIZE.width, SIZE.height);
      if (lift >= 0) {
        clear(TOP);
        put(lid[lift]!, TOP);
      } else {
        const wantsLid = toLift >= 0;
        const goal = wantsLid ? AHEAD : toTurn;
        const distance = goal - at;
        at = Math.abs(distance) < 0.02 ? goal : at + distance * FOLLOW;
        if (at !== goal) isMoving = true;
        const left = Math.floor(at);
        const row = gaze[level];
        const from = row?.[left];
        const to = row?.[Math.min(TURNS - 1, left + 1)];
        if (isReady(from) && isReady(to) && (at !== AHEAD || level !== LEVEL)) {
          clear(HEAD);
          put(from, HEAD);
          if (at > left) put(to, HEAD, at - left);
        }
        // Eyes closed: a blink, or the moment they need to change height.
        const blink = blinks[Math.round(at)];
        if (now < shutUntil) {
          isMoving = true;
          if (isReady(blink) && level === LEVEL && toLevel === LEVEL) {
            clear(EYES);
            put(blink, EYES);
          }
        } else if (level !== (wantsLid ? LEVEL : toLevel)) {
          level = wantsLid ? LEVEL : toLevel;
          isMoving = true;
        }
      }
      el.toggleAttribute("data-live", true);
      if (isMoving) wake();
    };
    function wake() {
      if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(paint);
    }

    const blink = () => {
      shutUntil = performance.now() + BLINK_MS;
      wake();
      window.clearTimeout(timer);
      // Now and then he blinks twice, which is what reads as a person rather than a loop.
      const pause = Math.random() < 0.25 ? 260 : REST_MS[0] + Math.random() * (REST_MS[1] - REST_MS[0]);
      timer = window.setTimeout(blink, pause);
    };

    const onMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse" || !onScreen) return;
      box ??= el.getBoundingClientRect();
      const x = (event.clientX - (box.left + box.width / 2)) / (window.innerWidth * 0.5);
      const y = (event.clientY - (box.top + box.height * 0.5)) / (window.innerHeight * 0.5);
      toTurn = Math.round(Math.max(-1, Math.min(1, x)) * AHEAD) + AHEAD;
      const nextLevel = y < -0.42 ? 0 : y > 0.5 ? 2 : LEVEL;
      if (nextLevel !== toLevel) {
        toLevel = nextLevel;
        shutUntil = performance.now() + 60;
      }
      wake();
    };
    const forget = () => {
      box = null;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry?.isIntersecting ?? false;
        window.clearTimeout(timer);
        if (!onScreen) return;
        loadGaze();
        if (opens && !savesData()) loadLid();
        timer = window.setTimeout(blink, REST_MS[0]);
        wake();
      },
      { rootMargin: "10%" },
    );
    observer.observe(el);
    base.addEventListener("load", wake);
    if (looks) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("scroll", forget, { passive: true });
      window.addEventListener("resize", forget);
    }
    setOpen.current = (isOpen) => {
      if (isOpen) loadLid();
      toLift = isOpen ? OPEN_FRAMES - 1 : -1;
      wake();
    };

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      base.removeEventListener("load", wake);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", forget);
      window.removeEventListener("resize", forget);
    };
  }, [opens]);

  useEffect(() => setOpen.current(open), [open]);

  return (
    <span ref={root} className={`${styles.portrait} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
      <img
        ref={still}
        src={`${BASE}/still-920.webp`}
        srcSet={`${BASE}/still-920.webp 920w, ${BASE}/still-1380.webp 1380w`}
        sizes="(min-width: 64rem) 40vw, 90vw"
        width={SIZE.width}
        height={SIZE.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        draggable={false}
      />
      <canvas width={SIZE.width} height={SIZE.height} aria-hidden />
    </span>
  );
}
