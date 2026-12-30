"use client";

import { useEffect, useRef } from "react";
import { angleTo, turnTo } from "./aim";
import { Perilla } from "./Perilla";

interface Props {
  /** The id of what the quiff points at. */
  target: string;
  alt?: string;
  className?: string;
}

/** Perilla with shoulders, pointing at one thing of the page. */
export function PointsAt({ target, alt, className }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const aim = () => {
      const perilla = root.current?.querySelector<HTMLElement>("[data-perilla]");
      const box = document.getElementById(target)?.getBoundingClientRect();
      if (!perilla || !box) return;
      turnTo(perilla, angleTo(perilla, box.left + box.width / 2, box.top + box.height / 2), true);
    };
    aim();
    window.addEventListener("resize", aim);
    return () => window.removeEventListener("resize", aim);
  }, [target]);

  return (
    <div ref={root} className={className}>
      <Perilla bust alt={alt} />
    </div>
  );
}
