"use client";

import { Fragment, useEffect, useImperativeHandle, useRef, type CSSProperties, type Ref } from "react";
import { Actor, moves, reach } from "@/components/character/actor";
import { Block } from "@/components/character/Block";
import { Figure } from "@/components/character/Figure";
import { gsap } from "@/lib/gsap";
import { posterOf } from "./posters";
import styles from "./pushed.module.css";

export interface Pusher {
  /** Push the name on screen away and bring this one. */
  bring: (index: number) => void;
}

interface Props {
  items: readonly { slug: string; name: string }[];
  ref?: Ref<Pusher>;
}

/** When the palms let the name go, in seconds of the shove. */
const RELEASE = 0.4;
/** From one letter to the next, the fall and the rise, and how far the rise follows the fall. */
const STEP = 0.028;
const FALL = 0.3;
const RISE = 0.42;
const FOLLOW = 0.24;
/** A project chosen while he was still busy is brought a little faster. */
const HURRY = 1.35;

/**
 * Luis against the name of the current project. To change it he leans in, the name gives way with
 * his palms, tips over letter by letter past the edge of the floor, and the next one comes up
 * behind it before his hands are back. Choosing again before he lets go only changes what comes;
 * after that he does it once more. With reduced motion the names simply change.
 */
export function PushedName({ items, ref }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const actor = useRef<Actor | null>(null);
  const shown = useRef(0);
  const wanted = useRef(0);
  const scene = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const him = root.current?.querySelector<HTMLElement>("[data-luis]");
    if (!him || !moves()) return;
    actor.current = new Actor(him, "lean", "shake", ["shove"]);
    return () => {
      actor.current?.destroy();
      actor.current = null;
      scene.current?.kill();
      scene.current = null;
    };
  }, []);

  useImperativeHandle(ref, () => {
    const word = (index: number) => root.current!.querySelectorAll<HTMLElement>("[data-word]")[index]!;
    const letters = (index: number) => word(index).querySelectorAll<HTMLElement>("[data-letter]");

    const swap = (from: number, to: number) => {
      delete word(from).dataset.on;
      word(to).dataset.on = "";
      shown.current = to;
    };

    const push = (rate: number) => {
      const from = shown.current;
      const him = root.current!.querySelector<HTMLElement>("[data-luis]")!;
      const width = him.clientWidth;
      const old = letters(from);
      actor.current?.play("shove", {
        rate,
        onTick: (seconds) => {
          // Under his palms until he lets go; then the one that comes up backs off with them.
          if (seconds <= RELEASE) gsap.set(word(from), { x: reach("shove", seconds) * width });
          else if (shown.current !== from)
            gsap.set(word(shown.current), { x: Math.max(0, reach("shove", seconds)) * width });
        },
      });

      const timeline = gsap.timeline({ onComplete: () => settle() });
      scene.current = timeline;
      timeline
        .timeScale(rate)
        .to({}, { duration: RELEASE + 0.1 }, 0)
        .call(
          () => {
            const to = wanted.current;
            if (to === from) {
              // He was sent back to the one he is holding: it returns with his hands.
              timeline.to(word(from), { x: 0, duration: 0.4, ease: "power3.out" }, RELEASE);
              return;
            }
            const next = letters(to);
            word(to).dataset.on = "";
            shown.current = to;
            gsap.set(next, { yPercent: 135, rotation: -7, transformOrigin: "0% 100%" });
            timeline
              .to(
                old,
                {
                  yPercent: 150,
                  xPercent: 24,
                  rotation: 24,
                  transformOrigin: "100% 100%",
                  duration: FALL,
                  ease: "power2.in",
                  stagger: STEP,
                },
                RELEASE,
              )
              .to(
                next,
                { yPercent: 0, rotation: 0, duration: RISE, ease: "back.out(1.5)", stagger: STEP },
                RELEASE + FOLLOW,
              )
              .call(
                () => {
                  delete word(from).dataset.on;
                  gsap.set([word(from), ...old], { clearProps: "transform,transformOrigin" });
                },
                [],
                RELEASE + FALL + STEP * old.length,
              );
          },
          [],
          RELEASE,
        );
    };

    const settle = () => {
      scene.current = null;
      gsap.set([word(shown.current), ...letters(shown.current)], { clearProps: "transform,transformOrigin" });
      if (wanted.current !== shown.current) push(HURRY);
    };

    return {
      bring(index) {
        if (index === wanted.current && index === shown.current) return;
        wanted.current = index;
        if (!root.current) return;
        if (!moves()) {
          swap(shown.current, index);
          return;
        }
        if (!scene.current && index !== shown.current) push(1);
      },
    };
  }, []);

  return (
    <div ref={root} aria-hidden className={styles.scene}>
      <div className={styles.words}>
        {items.map(({ slug, name }, index) => {
          const { width, length, tall, small } = posterOf(slug, name);
          const setting = {
            "--wdth": `${width}%`,
            "--len": length,
            "--tall": tall,
            "--wdth-s": `${small.width}%`,
            "--len-s": small.length,
            "--tall-s": small.tall,
          } as CSSProperties;
          const turn = small.split ? name.indexOf(" ") : -1;
          return (
            <span
              key={slug}
              data-word
              data-on={index === 0 ? "" : undefined}
              data-split={small.split || undefined}
              className={`type-display ${styles.word}`}
              style={setting}
            >
              {Array.from(name, (letter, place) => (
                <Fragment key={place}>
                  {place === turn && <i className={styles.turn} />}
                  <span data-letter>
                    {place === 0 ? <Block letter={letter} /> : letter === " " ? "\u00a0" : letter}
                  </span>
                </Fragment>
              ))}
            </span>
          );
        })}
      </div>
      <Figure className={styles.him} />
    </div>
  );
}
