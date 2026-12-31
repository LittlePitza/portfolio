import { matches, MQ, prefersReducedMotion } from "@/lib/motion";
import { pointer, watch } from "./pointer";
import { clips, sheets, type Clip } from "./clips";

/** One clip played once. */
export interface Play {
  /** 1 is real time. */
  rate?: number;
  /** Every painted frame, with the clip's own time in seconds. */
  onTick?: (seconds: number) => void;
  onEnd?: () => void;
}

/** How fast the pointer or the page has to go, in pixels a millisecond, to shake what he wears. */
const SHAKE = { pointer: 2.4, scroll: 1.6 };
/** The rest between one shake and the next. */
const SHAKE_EVERY_MS = 1700;
/** How long he looks at what he is told to before he goes back to the pointer. */
const LOOK_MS = 1900;
/** The eyes: how far they travel, in parts of the width, and how far away the pointer takes them there. */
const GAZE = { x: 0.0085, y: 0.0065, far: 420 };
const INK = "#141414";
const PAPER = "#f6f6f3";

const images = new Map<string, Promise<HTMLImageElement>>();
function image(src: string) {
  let ready = images.get(src);
  if (!ready) {
    const file = new Image();
    file.decoding = "async";
    file.src = src;
    ready = file.decode().then(() => file);
    images.set(src, ready);
  }
  return ready;
}

/** Fetches a clip ahead of the moment it is needed, in the size that `width` pixels ask for. */
export function warm(clip: Clip, width: number) {
  if (moves()) void image(pick(clip, width).src).catch(() => undefined);
}

function pick(clip: Clip, width: number) {
  const sheet = sheets[clip];
  const small = width * Math.min(2, devicePixelRatio) <= (sheet.small.width / clips[clip].columns) * 1.15;
  return small ? sheet.small : sheet.large;
}

/** Where a hand is at a moment of a clip, in parts of the drawing's width from where it starts. */
export function reach(clip: Clip, seconds: number) {
  const { hands, seconds: length } = clips[clip];
  if (!hands) return 0;
  const at = Math.min(1, seconds / length) * (hands.length - 1);
  const from = Math.floor(at);
  const next = hands[Math.min(from + 1, hands.length - 1)]!;
  return hands[from]! + (next - hands[from]!) * (at - from) - hands[0]!;
}

/**
 * Luis, frame by frame, on the canvas inside `root`. He repeats `rest` and, when asked, plays one
 * clip over it. His hair, his clothes and what hangs from him already move in the frames; a quick
 * pointer or a quick scroll plays `shake`, where only they move. On the bust the eyes and the
 * eyelids are painted live, so that he can look at things. He stops when he is out of sight.
 */
export class Actor {
  private readonly canvas: HTMLCanvasElement;
  private readonly pen: CanvasRenderingContext2D;
  private readonly loaded = new Map<Clip, HTMLImageElement>();
  private readonly seen: IntersectionObserver;
  private readonly sized: ResizeObserver;
  private readonly unwatch: () => void;
  private raf = 0;
  private last = 0;
  private time = 0;
  private playing: { clip: Clip; time: number; play: Play } | null = null;
  private painted = "";
  private inView = false;
  private shaken = 0;
  private gaze = { x: 0, y: 0 };
  private target: { x: number; y: number; until: number } | null = null;
  private blink = { next: 1800, left: 0 };
  private gone = false;

  constructor(
    private readonly root: HTMLElement,
    private rest: Clip,
    private readonly shake: Clip | null,
    others: readonly Clip[],
  ) {
    this.canvas = root.querySelector("canvas")!;
    this.pen = this.canvas.getContext("2d")!;
    this.seen = new IntersectionObserver(
      ([entry]) => {
        this.inView = entry!.isIntersecting;
        if (this.inView) {
          // The resting loop first; what he may do next arrives when nothing else is waiting.
          void this.load(rest).then(() => {
            for (const clip of [...others, ...(shake ? [shake] : [])]) void this.load(clip);
          });
          this.wake();
        }
      },
      { rootMargin: "120px" },
    );
    this.seen.observe(root);
    this.sized = new ResizeObserver(() => this.size());
    this.sized.observe(root);
    this.unwatch = watch(() => this.wake());
  }

  play(clip: Clip, play: Play = {}) {
    void this.load(clip);
    this.playing = { clip, time: 0, play };
    this.wake();
  }

  /** Changes the loop he goes back to. */
  repeat(clip: Clip) {
    void this.load(clip);
    this.rest = clip;
    this.time = 0;
    this.playing = null;
    this.wake();
  }

  get busy() {
    return this.playing !== null && this.playing.clip !== this.shake;
  }

  /** Look at a point of the window for a moment. */
  look(x: number, y: number) {
    this.target = { x, y, until: performance.now() + LOOK_MS };
    this.blink.left = 130;
    this.wake();
  }

  destroy() {
    this.gone = true;
    cancelAnimationFrame(this.raf);
    this.seen.disconnect();
    this.sized.disconnect();
    this.unwatch();
  }

  private async load(clip: Clip) {
    if (this.loaded.has(clip)) return;
    try {
      const file = await image(pick(clip, this.root.clientWidth).src);
      if (this.gone) return;
      this.loaded.set(clip, file);
      this.wake();
    } catch {
      // Without the sheet the still drawing stays.
    }
  }

  private size() {
    const ratio = Math.min(2, devicePixelRatio);
    this.canvas.width = Math.round(this.root.clientWidth * ratio);
    this.canvas.height = Math.round(this.root.clientHeight * ratio);
    this.painted = "";
    this.wake();
  }

  private wake() {
    if (this.raf || this.gone) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  private readonly tick = (now: number) => {
    this.raf = 0;
    const passed = Math.min(60, now - this.last);
    this.last = now;
    this.time += passed / 1000;

    if (
      !this.playing &&
      this.shake &&
      this.loaded.has(this.shake) &&
      now - this.shaken > SHAKE_EVERY_MS &&
      (pointer.speed > SHAKE.pointer || pointer.scroll > SHAKE.scroll)
    ) {
      this.shaken = now;
      this.playing = { clip: this.shake, time: 0, play: {} };
    }

    const current = this.playing;
    if (current) {
      const { seconds } = clips[current.clip];
      current.time = Math.min(seconds, current.time + (passed / 1000) * (current.play.rate ?? 1));
      current.play.onTick?.(current.time);
      this.paint(current.clip, current.time, passed);
      if (current.time >= seconds) {
        if (this.playing === current) this.playing = null;
        this.time = 0;
        current.play.onEnd?.();
      }
    } else {
      this.paint(this.rest, this.time % clips[this.rest].seconds, passed);
    }
    if ((this.inView || this.playing) && !document.hidden) this.raf = requestAnimationFrame(this.tick);
  };

  private paint(clip: Clip, seconds: number, passed: number) {
    const file = this.loaded.get(clip);
    if (!file || !this.canvas.width) return;
    const { count, columns, seconds: length, loop, eyes, tilt } = clips[clip];
    const frame = Math.min(count - 1, Math.floor((seconds / length) * count + (loop ? 0 : 0.001)));
    if (eyes) this.follow(passed, eyes[frame]!);
    const key = `${clip}${frame}${eyes ? `${this.gaze.x.toFixed(4)}${this.gaze.y.toFixed(4)}${this.blink.left > 0}` : ""}`;
    if (key === this.painted) return;
    this.painted = key;

    const { width, height } = this.canvas;
    const cellW = file.naturalWidth / columns;
    const cellH = file.naturalHeight / Math.ceil(count / columns);
    this.pen.clearRect(0, 0, width, height);
    this.pen.imageSmoothingQuality = "high";
    this.pen.drawImage(
      file,
      (frame % columns) * cellW,
      Math.floor(frame / columns) * cellH,
      cellW,
      cellH,
      0,
      0,
      width,
      height,
    );
    if (eyes) this.eyes(eyes[frame]!, tilt?.[frame] ?? 0, width, height);
    this.root.dataset.live = "";
  }

  /** The gaze goes to what he was told to look at, or to the pointer, and settles there. */
  private follow(passed: number, [x, y]: readonly number[]) {
    const now = performance.now();
    if (this.target && this.target.until < now) this.target = null;
    const at = this.target ?? (pointer.moved && matches(MQ.fine) ? pointer : null);
    let toX = 0;
    let toY = 0;
    if (at) {
      const box = this.root.getBoundingClientRect();
      const dx = at.x - (box.left + x! * box.width);
      const dy = at.y - (box.top + y! * box.height);
      const far = Math.hypot(dx, dy) || 1;
      const pull = Math.min(1, far / GAZE.far);
      toX = (dx / far) * pull * GAZE.x;
      toY = (dy / far) * pull * GAZE.y;
    }
    const ease = 1 - Math.exp(-passed / 70);
    this.gaze.x += (toX - this.gaze.x) * ease;
    this.gaze.y += (toY - this.gaze.y) * ease;
    if (Math.abs(toX - this.gaze.x) < 0.00005) this.gaze.x = toX;
    if (Math.abs(toY - this.gaze.y) < 0.00005) this.gaze.y = toY;

    this.blink.left -= passed;
    this.blink.next -= passed;
    if (this.blink.next < 0) {
      this.blink.left = 130;
      this.blink.next = 2200 + Math.random() * 3400;
    }
  }

  /** Two pupils inside the lenses, or two shut eyelids. */
  private eyes([lx, ly, rx, ry]: readonly number[], tilt: number, width: number, height: number) {
    const pen = this.pen;
    for (const [x, y, wide] of [
      [lx!, ly!, 1],
      [rx!, ry!, 0.9],
    ] as const) {
      pen.save();
      pen.translate((x + this.gaze.x) * width, y * height + this.gaze.y * width);
      pen.rotate((tilt * Math.PI) / 180);
      if (this.blink.left > 0) {
        pen.fillStyle = PAPER;
        pen.beginPath();
        pen.ellipse(
          -this.gaze.x * width,
          -this.gaze.y * width,
          width * 0.0185 * wide,
          width * 0.0225,
          0,
          0,
          Math.PI * 2,
        );
        pen.fill();
        pen.strokeStyle = INK;
        pen.lineWidth = width * 0.0062;
        pen.lineCap = "round";
        pen.beginPath();
        pen.arc(0, -width * 0.012, width * 0.0165 * wide, Math.PI * 0.18, Math.PI * 0.82);
        pen.stroke();
      } else {
        pen.fillStyle = INK;
        pen.beginPath();
        pen.ellipse(0, 0, width * 0.0088 * wide, width * 0.0142, 0, 0, Math.PI * 2);
        pen.fill();
        pen.fillStyle = PAPER;
        pen.beginPath();
        pen.arc(width * 0.0028, -width * 0.0055, width * 0.0027, 0, Math.PI * 2);
        pen.fill();
      }
      pen.restore();
    }
  }
}

/** Whether he moves at all: not when the visitor asked for less motion. */
export const moves = () => !prefersReducedMotion();
