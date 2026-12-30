"use client";

import { useEffect } from "react";
import { matches, MQ } from "@/lib/motion";

const FRAMES = 17;
/** The frame the still picture was taken at. */
const REST = 8;
/** How much of the way to its target the turn covers on each frame. */
const FOLLOW = 0.14;

interface Turn {
  el: HTMLElement;
  ctx: CanvasRenderingContext2D;
  frames: HTMLImageElement[];
  visible: boolean;
  at: number;
  drawn: number;
}

const pad = (value: number) => String(value).padStart(2, "0");

/** Whether the visitor asked the browser to spend less data. */
function savesData() {
  return (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
}

/**
 * Turns the machines on screen: with the pointer where there is one, with the scroll on a
 * phone. Frames load only for a machine that is on screen and not switched off (`data-off`),
 * smaller ones on a narrow screen, and none at all with reduced motion or data saving.
 * Renders nothing; mount it once in a page with Models.
 */
export function ModelTurn() {
  useEffect(() => {
    if (!matches(MQ.motion) || savesData()) return;
    const byPointer = matches(MQ.fine);
    const folder = window.innerWidth < 768 ? "turn-s" : "turn";
    const turns: Turn[] = [];
    let pointer = 0.5;
    let raf = 0;

    const load = (turn: Turn) => {
      if (turn.frames.length > 0) return;
      turn.frames = Array.from({ length: FRAMES }, (_, index) => {
        const image = new Image();
        image.decoding = "async";
        image.src = `${turn.el.dataset.turn}/${folder}/${pad(index)}.webp`;
        return image;
      });
    };

    const targetOf = (turn: Turn) => {
      if (byPointer) return pointer * (FRAMES - 1);
      const box = turn.el.getBoundingClientRect();
      const seen = (window.innerHeight - box.top) / (window.innerHeight + box.height);
      return Math.max(0, Math.min(1, seen)) * (FRAMES - 1);
    };

    const paint = () => {
      raf = 0;
      let isMoving = false;
      for (const turn of turns) {
        if (!turn.visible || turn.el.closest("[data-off]")) continue;
        load(turn);
        const distance = targetOf(turn) - turn.at;
        turn.at += distance * FOLLOW;
        if (Math.abs(distance) > 0.05) isMoving = true;
        const index = Math.round(turn.at);
        const frame = turn.frames[index];
        if (index === turn.drawn) continue;
        if (frame?.complete && frame.naturalWidth === 0) continue;
        if (!frame?.complete) {
          isMoving = true;
          continue;
        }
        turn.drawn = index;
        const { canvas } = turn.ctx;
        turn.ctx.clearRect(0, 0, canvas.width, canvas.height);
        turn.ctx.drawImage(frame, 0, 0, canvas.width, canvas.height);
        turn.el.toggleAttribute("data-turning", true);
      }
      if (isMoving) wake();
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer = event.clientX / window.innerWidth;
      wake();
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const turn = turns.find((candidate) => candidate.el === entry.target);
        if (turn) turn.visible = entry.isIntersecting;
      }
      if (!byPointer) wake();
    });
    document.querySelectorAll<HTMLElement>("[data-turn]").forEach((el) => {
      const ctx = el.querySelector("canvas")?.getContext("2d");
      if (!ctx) return;
      turns.push({ el, ctx, frames: [], visible: false, at: REST, drawn: REST });
      observer.observe(el);
    });

    if (byPointer) document.addEventListener("pointermove", onMove, { passive: true });
    else window.addEventListener("scroll", wake, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", wake);
    };
  }, []);

  return null;
}
