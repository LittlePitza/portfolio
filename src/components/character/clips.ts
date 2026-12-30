import data from "@/assets/luis/clips.json";
import bust from "@/assets/luis/bust.webp";
import bustSmall from "@/assets/luis/bust-s.webp";
import lean from "@/assets/luis/lean.webp";
import leanSmall from "@/assets/luis/lean-s.webp";
import shake from "@/assets/luis/shake.webp";
import shakeSmall from "@/assets/luis/shake-s.webp";
import shakeBust from "@/assets/luis/shakeBust.webp";
import shakeBustSmall from "@/assets/luis/shakeBust-s.webp";
import shove from "@/assets/luis/shove.webp";
import shoveSmall from "@/assets/luis/shove-s.webp";
import walk from "@/assets/luis/walk.webp";
import walkSmall from "@/assets/luis/walk-s.webp";
import wave from "@/assets/luis/wave.webp";
import waveSmall from "@/assets/luis/wave-s.webp";

/** What he does. Whole: leaning, one shove, walking. Bust: resting, one wave. `shake` moves only what he wears. */
export type Clip = "lean" | "shove" | "walk" | "shake" | "bust" | "wave" | "shakeBust";

interface ClipData {
  count: number;
  columns: number;
  seconds: number;
  loop: boolean;
  /** Where the palms are in each frame, in parts of the width. */
  hands?: number[];
  /** The centre of each eye in each frame, in parts of the width and the height: x, y, x, y. */
  eyes?: number[][];
  /** How the head leans in each frame, in degrees. */
  tilt?: number[];
}

/** Written with the sheets by scripts/character/sheets.py. */
export const clips = data as Record<Clip, ClipData>;

/** A sheet for large or sharp screens and one for phones. */
export const sheets = {
  lean: { large: lean, small: leanSmall },
  shove: { large: shove, small: shoveSmall },
  walk: { large: walk, small: walkSmall },
  shake: { large: shake, small: shakeSmall },
  bust: { large: bust, small: bustSmall },
  wave: { large: wave, small: waveSmall },
  shakeBust: { large: shakeBust, small: shakeBustSmall },
} as const;
