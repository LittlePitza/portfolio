"use client";

import { useEffect, useRef } from "react";
import { Actor, moves } from "./actor";
import { Figure } from "./Figure";

interface Props {
  alt: string;
  className?: string;
  /** What he looks at for a moment, a selector; again each time `glance` changes. */
  lookAt?: string;
  glance?: number;
  /** He waves by himself the first time he is seen. */
  greets?: boolean;
}

/** Luis from the waist up. He nods to his music, follows the pointer with his eyes and waves back at whoever points at him. */
export function Bust({ alt, className, lookAt, glance = 0, greets = true }: Props) {
  const root = useRef<HTMLSpanElement>(null);
  const actor = useRef<Actor | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !moves()) return;
    const him = new Actor(el, "bust", "shakeBust", ["wave"]);
    actor.current = him;
    const wave = () => {
      if (!him.busy) him.play("wave");
    };
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") wave();
    };
    const met = new IntersectionObserver(
      ([entry]) => {
        if (!entry!.isIntersecting) return;
        met.disconnect();
        if (greets) timer = window.setTimeout(wave, 500);
      },
      { threshold: 0.6 },
    );
    let timer = 0;
    met.observe(el);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("click", wave);
    return () => {
      window.clearTimeout(timer);
      met.disconnect();
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("click", wave);
      him.destroy();
      actor.current = null;
    };
  }, [greets]);

  useEffect(() => {
    const box = lookAt ? document.querySelector(lookAt)?.getBoundingClientRect() : undefined;
    if (box) actor.current?.look(box.left + box.width / 2, box.top + box.height / 2);
  }, [lookAt, glance]);

  return <Figure ref={root} bust alt={alt} className={className} />;
}
