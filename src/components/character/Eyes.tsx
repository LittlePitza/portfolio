"use client";

import { useEffect } from "react";
import { matches, MQ } from "@/lib/motion";

/** How far the eyes travel, in the drawing's units, and how far away the pointer takes them there. */
const REACH = 1.5;
const FAR = 420;

/** Every Perilla on screen watches the pointer. Renders nothing; the site's frame mounts it once. */
export function Eyes() {
  useEffect(() => {
    if (!matches(MQ.motion) || !matches(MQ.fine)) return;
    let raf = 0;
    let x = 0;
    let y = 0;

    const look = () => {
      raf = 0;
      for (const el of document.querySelectorAll<HTMLElement>("[data-perilla]")) {
        const box = el.getBoundingClientRect();
        if (box.bottom < 0 || box.top > window.innerHeight) continue;
        const dx = x - (box.left + box.width / 2);
        const dy = y - (box.top + box.width / 2);
        const reach = REACH * Math.min(1, Math.hypot(dx, dy) / FAR) || 0;
        // The eyes sit on a head that turns and flips, so the direction is undone by the same.
        const turn = (parseFloat(el.style.getPropertyValue("--turn")) || 0) * (Math.PI / 180);
        const angle = Math.atan2(dy, dx) - turn;
        const flip = el.style.getPropertyValue("--flip") === "-1" ? -1 : 1;
        const straight = Math.atan2(dy, dx);
        el.style.setProperty("--gaze-x", (Math.cos(straight) * reach * 0.8).toFixed(2));
        el.style.setProperty("--gaze-y", (Math.sin(straight) * reach * 0.8).toFixed(2));
        el.style.setProperty("--eye-x", (Math.cos(angle) * reach * flip).toFixed(2));
        el.style.setProperty("--eye-y", (Math.sin(angle) * reach * 0.8).toFixed(2));
      }
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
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
