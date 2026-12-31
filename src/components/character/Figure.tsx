import type { Ref } from "react";
import still from "@/assets/luis/lean-still.webp";
import stillBust from "@/assets/luis/bust-still.webp";
import styles from "./luis.module.css";

interface Props {
  bust?: boolean;
  /** What the drawing shows. Without it he is decoration. */
  alt?: string;
  className?: string;
  ref?: Ref<HTMLSpanElement>;
}

/** Luis standing still, with an empty canvas over him where an Actor may paint. */
export function Figure({ bust = false, alt = "", className = "", ref }: Props) {
  const drawing = bust ? stillBust : still;
  return (
    <span
      ref={ref}
      data-luis
      className={`${styles.luis} ${className}`}
      style={{ aspectRatio: `${drawing.width} / ${drawing.height}` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- one flat drawing, already the size it is shown at */}
      <img
        src={drawing.src}
        width={drawing.width}
        height={drawing.height}
        alt={alt}
        draggable={false}
        decoding="async"
        loading={bust ? "lazy" : undefined}
      />
      <canvas aria-hidden />
    </span>
  );
}
