"use client";

import { useEffect } from "react";
import { matches, MQ } from "@/lib/motion";

/** How much the nearest layer moves, in the drawing's units, with the pointer at the edge of the screen. */
const REACH = 3.2;

/** The layers of every machine on screen shift with the pointer. Renders nothing; mount it once. */
export function MachineLook() {
  useEffect(() => {
    if (!matches(MQ.motion) || !matches(MQ.fine)) return;
    let raf = 0;
    let x = 0;
    let y = 0;

    const look = () => {
      raf = 0;
      for (const el of document.querySelectorAll<HTMLElement>("[data-machine]")) {
        if (el.closest("[data-off]")) continue;
        const box = el.getBoundingClientRect();
        if (box.bottom < 0 || box.top > window.innerHeight) continue;
        el.style.setProperty("--look-x", (x * REACH).toFixed(2));
        el.style.setProperty("--look-y", (y * REACH).toFixed(2));
      }
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x = (event.clientX / window.innerWidth) * 2 - 1;
      y = (event.clientY / window.innerHeight) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(look);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);

  return null;
}
