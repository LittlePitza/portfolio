"use client";

import { useEffect, useRef } from "react";
import { Actor, moves, reach } from "./actor";
import { Crate } from "./Crate";
import { Figure } from "./Figure";

/** How long he rests before he tries again, and when his palms leave the number. */
const REST_MS = 3200;
const RELEASE = 0.4;

/** Luis pushing a number that does not move: it gives a little under his palms and comes back. */
export function StuckNumber({ number, className }: { number: string; className?: string }) {
  const him = useRef<HTMLSpanElement>(null);
  const digits = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = him.current;
    const word = digits.current;
    if (!el || !word || !moves()) return;
    const actor = new Actor(el, "lean", "shake", ["shove"]);
    const push = () => {
      if (actor.busy || document.hidden) return;
      actor.play("shove", {
        onTick: (seconds) => {
          const back = Math.max(0, seconds - RELEASE);
          const far = reach("shove", Math.min(seconds, RELEASE)) * el.clientWidth;
          word.style.translate = `${far * Math.exp(-9 * back) * Math.cos(16 * back)}px 0`;
        },
        onEnd: () => {
          word.style.translate = "";
        },
      });
    };
    const timer = window.setInterval(push, REST_MS);
    const block = word.parentElement!;
    block.addEventListener("click", push);
    return () => {
      window.clearInterval(timer);
      block.removeEventListener("click", push);
      actor.destroy();
    };
  }, []);

  return (
    <>
      <Figure ref={him} className={className} />
      <Crate ref={digits} text={number} />
    </>
  );
}
