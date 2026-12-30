"use client";

import { useEffect } from "react";
import { matches, MQ } from "@/lib/motion";

/** A model wakes when this much of it is on screen, so a neighbour peeking in stays asleep. */
const AWAKE = 0.6;
/** How much of the way to the pointer the tilt covers on each frame. */
const FOLLOW = 0.12;
/** Below this distance the tilt has arrived and the loop stops. */
const SETTLED = 0.002;

/** Follows the pointer over whichever model it is on, and lets go of it gently. */
function followPointer() {
  let plate: HTMLElement | null = null;
  let frame = 0;
  const now = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };

  const paint = () => {
    now.x += (target.x - now.x) * FOLLOW;
    now.y += (target.y - now.y) * FOLLOW;
    plate?.style.setProperty("--tx", now.x.toFixed(4));
    plate?.style.setProperty("--ty", now.y.toFixed(4));
    const isSettled = Math.hypot(target.x - now.x, target.y - now.y) < SETTLED;
    frame = isSettled ? 0 : requestAnimationFrame(paint);
  };
  const run = () => {
    if (!frame) frame = requestAnimationFrame(paint);
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const over = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-plate]") : null;
    if (!over) {
      target.x = 0;
      target.y = 0;
      if (plate) run();
      return;
    }
    if (over !== plate) {
      plate?.style.removeProperty("--tx");
      plate?.style.removeProperty("--ty");
      plate = over;
      now.x = 0;
      now.y = 0;
    }
    const box = over.getBoundingClientRect();
    target.x = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width) * 2 - 1));
    target.y = Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height) * 2 - 1));
    run();
  };

  document.addEventListener("pointermove", onMove, { passive: true });
  return () => {
    document.removeEventListener("pointermove", onMove);
    cancelAnimationFrame(frame);
  };
}

/**
 * Runs the page's covers as models (docs/03-modelos.md): marks each `[data-plate]` with
 * `data-live` while most of it is on screen, on a phone as on the stage, and tilts the one
 * under a fine pointer. The stylesheets do the rest. With reduced motion it does nothing,
 * and the covers are still drawings. Renders nothing; mount it once in a page with covers.
 */
export function ModelDriver() {
  useEffect(() => {
    if (!matches(MQ.motion)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.toggleAttribute("data-live", entry.intersectionRatio >= AWAKE);
      },
      { threshold: [0, AWAKE] },
    );
    document.querySelectorAll("[data-plate]:not([data-view])").forEach((plate) => observer.observe(plate));
    const release = matches(MQ.fine) ? followPointer() : undefined;
    return () => {
      observer.disconnect();
      release?.();
    };
  }, []);

  return null;
}
