"use client";

import { useEffect, useRef, type RefObject } from "react";
import { matches, MQ } from "@/lib/motion";
import { bustA, bustB, colors, saysFor, sceneA, sceneB, type Sign } from "./scenes";

/** Drawn by hand, twelve poses a second: more would look like a machine moved him. */
const FPS = 12;
type Draw = (time: number) => string;

/** Redraws the SVG while it is on screen; with reduced motion the server's drawing stays. */
function useInk(
  svg: RefObject<SVGSVGElement | null>,
  start: (svg: SVGSVGElement) => { draw: Draw; stop?: () => void },
) {
  const begin = useRef(start);
  useEffect(() => {
    const el = svg.current;
    if (!el || !matches(MQ.motion)) return;
    const { draw, stop } = begin.current(el);
    let request = 0;
    let time = 0;
    let last = 0;
    const tick = (now: number) => {
      request = requestAnimationFrame(tick);
      if (now - last < 1000 / FPS - 4) return;
      // A pause off screen or in another tab does not skip ahead.
      time += Math.min(now - last, 200) / 1000;
      last = now;
      el.innerHTML = draw(time);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(request);
      if (entry?.isIntersecting) request = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(request);
      stop?.();
    };
  }, [svg]);
}

/** Where the pointer is from the middle of the drawing, -1 to 1, and in the drawing's own units. */
function followPointer(el: SVGSVGElement, center: [number, number]) {
  const { width } = el.viewBox.baseVal;
  const at = { x: 0, y: 0, unit: null as [number, number] | null };
  const move = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const box = el.getBoundingClientRect();
    const scale = box.width / width;
    const x = (event.clientX - box.left) / scale;
    const y = (event.clientY - box.top) / scale;
    const clamp = (value: number) => Math.max(-1, Math.min(1, value));
    at.x = clamp((x - center[0]) / 420);
    at.y = clamp((y - center[1]) / 320);
    at.unit = [x, y];
  };
  window.addEventListener("pointermove", move, { passive: true });
  return { at, stop: () => window.removeEventListener("pointermove", move) };
}

/** Shut for two poses every few seconds, never at the same interval. */
const blink = (time: number) => ((time * 0.93) % 4.1 < 0.14 || (time * 1.07) % 6.7 < 0.12 ? 0 : 1);

const FIRST_A = bustA({ time: 0, text: null, age: 0, look: {}, lid: 1, point: null });

export function BeardBust({ messages, label, className }: { messages: string[]; label: string; className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const next = useRef<() => void>(() => {});
  useInk(svg, (el) => {
    const pointer = followPointer(el, [320, 290]);
    let index = -1;
    let since = -1.2;
    let asked = false;
    next.current = () => {
      asked = true;
    };
    return {
      stop: pointer.stop,
      draw: (time) => {
        const text = index < 0 ? null : messages[index % messages.length]!;
        const age = time - since;
        const done = text ? age > saysFor(text) : false;
        // Between one thing and the next the beard only breathes.
        if (asked || (index < 0 ? age > 2 : age > saysFor(text ?? "") + 2.4)) {
          asked = false;
          index += 1;
          since = time;
        }
        const { x, y, unit } = pointer.at;
        const point: [number, number] | null = unit
          ? [(unit[0] - 304) / 11.4 + 10, (unit[1] - 462) / 11.4 + 10.5]
          : null;
        return bustA({ time, text: done ? null : text, age: time - since, look: { x, y }, lid: blink(time), point });
      },
    };
  });
  return (
    <button type="button" className={className} aria-label={label} onClick={() => next.current()}>
      <svg ref={svg} viewBox="0 0 600 830" aria-hidden="true" dangerouslySetInnerHTML={{ __html: FIRST_A }} />
    </button>
  );
}

const PEEK = 0.43;

export function HatchBust({ color, label, className }: { color: string; label: string; className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const hide = useRef<() => void>(() => {});
  useInk(svg, (el) => {
    const pointer = followPointer(el, [400, 380]);
    let open = 0.12;
    let speed = 0;
    let until = 0.8;
    let asked = false;
    hide.current = () => {
      asked = true;
    };
    return {
      stop: pointer.stop,
      draw: (time) => {
        if (asked) {
          asked = false;
          until = time + 1.5;
        }
        // Down at once, up on a spring.
        const goal = time < until ? PEEK : 1;
        speed = goal < open ? (goal - open) * 0.6 : (speed + (goal - open) * 0.3) * 0.62;
        open += speed;
        const { x, y } = pointer.at;
        const breath = Math.sin(time * 2.1) * 0.6;
        return bustB({
          bg: color,
          open: Math.min(1.04, open),
          look: { x, y },
          lid: goal < 1 ? 1 : blink(time),
          tilt: -6 + breath - speed * 26,
        });
      },
    };
  });
  return (
    <button type="button" className={className} aria-label={label} onClick={() => hide.current()}>
      <svg
        ref={svg}
        viewBox="40 -40 720 850"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: bustB({ bg: color, open: 1, look: {}, lid: 1, tilt: -6 }) }}
      />
    </button>
  );
}

/** He hangs from the chain until the next project's colour comes down, and its name with it. */
export function ChainLoop({
  signs,
  className,
  children,
}: {
  signs: Sign[];
  className?: string;
  children?: React.ReactNode;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLParagraphElement>(null);
  useInk(svg, () => ({
    draw: (time) => {
      const scene = sceneA(time);
      const sign = signs[scene.at % signs.length]!;
      if (plane.current) plane.current.style.backgroundColor = scene.bg;
      if (name.current && name.current.textContent !== sign.name) {
        name.current.textContent = sign.name;
        name.current.style.color = sign.ink;
      }
      return scene.svg;
    },
  }));
  return (
    <div ref={plane} className={className} style={{ backgroundColor: colors[0] }}>
      <div>
        {children}
        <p ref={name} className="type-display" aria-hidden="true">
          {signs[0]!.name}
        </p>
      </div>
      <svg ref={svg} viewBox="0 0 700 1230" aria-hidden="true" dangerouslySetInnerHTML={{ __html: sceneA(1.7).svg }} />
    </div>
  );
}

export function CrankLoop({ signs, className }: { signs: Sign[]; className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  useInk(svg, () => ({ draw: (time) => sceneB(time, signs).svg }));
  return (
    <svg
      ref={svg}
      className={className}
      viewBox="-40 -80 1000 1190"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: sceneB(0.4, signs).svg }}
    />
  );
}
