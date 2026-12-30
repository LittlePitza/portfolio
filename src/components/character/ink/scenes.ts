import { f, group, path, thru } from "./pen";
import { K, W, O, rest, bust, figure, type Look } from "./beard";
import { hatch, crank } from "./hatch";
import { word, columns, COLS, type Level } from "./letters";

/** A frame: its ground, its drawing and which project it has reached. */
export interface Scene {
  bg: string;
  svg: string;
  at: number;
}
export interface Sign {
  name: string;
  color: string;
  ink: string;
}
interface Talk {
  time: number;
  text: string | null;
  age: number;
  look: Look;
  lid: number;
  point: [number, number] | null;
}
interface Peek {
  bg: string;
  open: number;
  look: Look;
  lid: number;
  tilt: number;
}
type Key = [at: number, value: number, ease?: keyof typeof EASE];

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const EASE = {
  io: (u: number) => u * u * (3 - 2 * u),
  in: (u: number) => u * u * u,
  out: (u: number) => 1 - (1 - u) ** 3,
  lin: (u: number) => u,
  back: (u: number) => 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2,
};
/** Value at t from a list of [time, value, how it arrives]. */
const key = (t: number, k: Key[]) => {
  let i = 0;
  while (i < k.length - 1 && t >= k[i + 1][0]) i++;
  if (i === k.length - 1) return k[i][1];
  const [a, x] = k[i],
    [b, y, e = "io"] = k[i + 1];
  return x + (y - x) * EASE[e](clamp((t - a) / (b - a)));
};
/** The projects' own colours, without the one his overshirt would vanish into. */
export const colors = ["#f5b82e", "#8ec5ff", "#8b3dff", "#0fa3b1", "#1fa37a"];

/* ---------- 1: he hangs from the chain until the next colour comes down ---------- */
export const A_TIME = 5.4;
const line = `<path d="M-3000 1168H4000" stroke="${K}" stroke-width="10"/>`;
const battery =
  (k: number): Level =>
  (c, r) => {
    if (r < 3 || r > 8 || c < 1 || c > 10) return 0.1;
    if (c === 10) return r > 4 && r < 7 ? 1 : 0.1;
    if (r === 3 || r === 8 || c === 1 || c === 9) return 1;
    return c >= 3 && c <= 7 && r > 4 && r < 7 && (c - 2) / 5 <= k ? 1 : 0.1;
  };
const TICK = [
  "000000000001",
  "000000000011",
  "000000000110",
  "110000001100",
  "011000011000",
  "001100110000",
  "000111100000",
  "000011000000",
];
const tick: Level = (c, r) => (TICK[r - 2]?.[c] === "1" ? 1 : 0.12);
export function sceneA(time: number): Scene {
  const n = Math.floor(time / A_TIME),
    t = time - n * A_TIME,
    now = colors[n % colors.length],
    next = colors[(n + 1) % colors.length];
  const hang = key(t, [
    [0.7, 0],
    [0.95, 1, "out"],
    [2.72, 1],
    [2.86, 0, "lin"],
  ]);
  const w = Math.sin((t - 0.9) * 7.2) * hang,
    s = Math.sin((t - 0.9) * 3.1) * hang;
  const gy = key(t, [
    [0, 150],
    [0.75, 158],
    [1, 186, "out"],
    [2.55, 214],
    [2.78, 470, "in"],
    [2.92, 446],
    [3.02, 446],
    [3.32, 236, "in"],
    [3.6, 116, "out"],
    [4.05, 150],
  ]);
  const ny = key(t, [
    [0, 592],
    [0.5, 650],
    [0.82, 556, "out"],
    [1.05, 626],
    [2.55, 668],
    [2.8, 800, "in"],
    [2.95, 812],
    [3.12, 806],
    [3.5, 600, "back"],
    [4, 566, "out"],
    [4.4, 592],
  ]);
  const hy = key(t, [
    [0, 856],
    [0.5, 914],
    [0.82, 800, "out"],
    [1.05, 860],
    [2.55, 900],
    [2.8, 1010, "in"],
    [2.95, 1022],
    [3.12, 1014],
    [3.5, 864, "back"],
    [4, 838, "out"],
    [4.4, 856],
  ]);
  const nx =
    330 +
    s * 16 +
    key(t, [
      [2.7, 0],
      [2.95, -26],
      [3.4, 0],
    ]);
  const hx =
    key(t, [
      [0, 338],
      [0.5, 316],
      [0.95, 262, "out"],
      [2.6, 262],
      [2.85, 290],
      [3.4, 338],
    ]) +
    s * 40;
  const L = key(t, [
    [0.72, 0],
    [1, 1, "out"],
    [2.6, 1],
    [2.78, 0, "in"],
  ]);
  const feet = [
    [262 + (112 - 262) * L + w * 34 + s * 34, 1130 + (985 - 1130) * L - w * 26, L * (62 + w * 16)],
    [400 + (292 - 400) * L - w * 40 + s * 30, 1130 + (1072 - 1130) * L + w * 22, L * (22 - w * 22)],
  ];
  const lid = key(t, [
    [0, 1],
    [0.8, 1],
    [0.95, 0],
    [2.5, 0],
    [2.62, 1.15],
    [3, 0],
    [3.2, 1],
  ]);
  const level: Level =
    t < 0.95 || t > 4.7
      ? (c, r) => rest(c, r, 12)
      : t < 2.7
        ? battery(clamp((t - 1) / 1.45))
        : t < 3.25
          ? (c, r) => ((c + r) % 2 ? 1 : 0.35)
          : tick;
  const drop = key(t, [
    [2.6, -60],
    [2.98, 1230, "in"],
    [3.08, 1168],
    [3.18, 1200],
    [5.4, 1200],
  ]);
  let out = "";
  if (t > 2.55 && t < 3.2)
    out += `<rect x="-3000" y="-40" width="7000" height="${f(Math.max(0, drop + 40))}" fill="${next}"/><path d="M-3000 ${f(drop)}H4000" stroke="${K}" stroke-width="26"/><path d="M-3000 ${f(drop - 34)}H4000" stroke="${K}" stroke-width="5"/>`;
  out += line;
  const gx = 500;
  out += group(
    Array.from({ length: 48 }, (_, i) => `<circle cx="${f(gx + 6)}" cy="${f(gy + 92 - i * 18)}" r="7.4"/>`).join(""),
    { fill: K },
  );
  out += path(
    thru([
      [gx - 8, gy + 92, 1],
      [gx + 20, gy + 92, 1],
      [gx + 30, gy + 134],
      [gx + 6, gy + 152],
      [gx - 18, gy + 134],
    ]),
    O,
    { stroke: K, "stroke-width": 8 },
  );
  if (hang > 0.5)
    for (const [x, y, a] of [
      [108, 380, -36],
      [84, 440, -14],
      [150, 326, -58],
    ])
      out += group(path("M0 0H-34", "none", { stroke: K, "stroke-width": 9, "stroke-linecap": "round" }), {
        transform: `translate(${f(x + w * 7)} ${f(y + ny - 640)}) rotate(${-a})`,
      });
  out += figure({
    neck: [nx, ny],
    hip: [hx, hy],
    grip: [gx, gy],
    feet,
    level,
    flare: 6 + hang * 22,
    tilt:
      key(t, [
        [0.6, 0],
        [1, -12],
        [2.6, -12],
        [2.86, 7],
        [3.4, 0],
      ]) +
      s * 4,
    look: {
      x: t > 3.3 ? 0.1 : 0.7,
      y: t < 0.8 || (t > 3.3 && t < 3.8) ? -1 : 0,
      lid: Math.min(1.15, lid),
      brow: key(t, [
        [0.7, 0],
        [0.95, 1],
        [2.5, 1],
        [2.62, -1],
        [3, 0.8],
        [3.4, 0],
      ]),
    },
    id: "fa",
  });
  return { bg: t >= 3.18 ? next : now, svg: out, at: t > 2.94 ? n + 1 : n };
}

/* ---------- 2: he turns the crank and the sign rolls on ---------- */
export const B_TURN = 1.35;
export function sceneB(time: number, names: Sign[]): Scene {
  const u = time / B_TURN,
    a = u + 0.055 * Math.sin(u * Math.PI * 2 - 0.6);
  const q = u / 3,
    n = Math.floor(q),
    roll = EASE.io(clamp((q - n - 0.2) / 0.8)),
    at = n + roll;
  const g = (cx: number, cy: number, r: number, turn: number, teeth: number) => {
    let p = "";
    for (let i = 0; i < teeth; i++) {
      const b = (i / teeth + turn) * Math.PI * 2,
        h = Math.PI / teeth;
      for (const [d, k] of [
        [-h * 0.62, 1],
        [-h * 0.4, 1.2],
        [h * 0.4, 1.2],
        [h * 0.62, 1],
      ])
        p += `${p ? "L" : "M"}${f(cx + Math.cos(b + d) * r * k)} ${f(cy + Math.sin(b + d) * r * k)}`;
    }
    return (
      path(`${p}Z`, W, { stroke: K, "stroke-width": 10, "stroke-linejoin": "round" }) +
      `<circle cx="${cx}" cy="${cy}" r="${f(r * 0.34)}" fill="${K}"/>` +
      [0, 1, 2]
        .map((i) => {
          const b = (i / 3 + turn) * Math.PI * 2;
          return `<circle cx="${f(cx + Math.cos(b) * r * 0.66)}" cy="${f(cy + Math.sin(b) * r * 0.66)}" r="${f(r * 0.13)}" fill="${K}"/>`;
        })
        .join("")
    );
  };
  let s = "";
  // the sign: a window onto a strip that rolls
  const X = -10,
    Y = -52,
    w = 940,
    h = 236;
  s += `<clipPath id="sign"><rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="22"/></clipPath>`;
  let strip = "";
  for (let i = n; i <= n + 1; i++) {
    const y = Y + (i - at) * h;
    strip += `<rect x="${X}" y="${f(y)}" width="${w}" height="${h + 1}" fill="${names[i % names.length].color}"/><path d="M${X} ${f(y + h)}h${w}" stroke="${K}" stroke-width="8"/><text x="${X + w / 2}" y="${f(y + h * 0.66)}" text-anchor="middle" fill="${names[i % names.length].ink}">${names[i % names.length].name}</text>`;
  }
  s +=
    group(strip, { "clip-path": "url(#sign)" }) +
    `<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="22" fill="none" stroke="${K}" stroke-width="16"/>`;
  s +=
    [
      [X + 30, Y + 30],
      [X + w - 30, Y + 30],
      [X + 30, Y + h - 30],
    ]
      .map(
        ([x, y]) =>
          `<circle cx="${x}" cy="${y}" r="11" fill="${W}" stroke="${K}" stroke-width="6"/><path d="M${x - 6} ${y - 4}L${x + 6} ${y + 4}" stroke="${K}" stroke-width="5"/>`,
      )
      .join("") + `<circle cx="${X + w - 30}" cy="${Y + h - 30}" r="8" fill="${K}"/>`;
  // post, belt and wheels between the crank and the sign
  s += path(`M650 ${Y + h}V1070H720V${Y + h}Z`, W, { stroke: K, "stroke-width": 11 });
  s += g(685, 300, 66, (a * 13) / 10, 10) + g(672, 480, 92, -a, 13) + g(566, 726, 124, (a * 13) / 18 + 0.02, 18);
  s += `<path d="M-3000 1074H4000" stroke="${K}" stroke-width="11"/>` + path("M590 1040H780V1074H590Z", K);
  const v = (u + 0.2) % 5.3,
    blink = v < 0.09;
  s += crank(a, {
    x: 0.8 * Math.cos(a * Math.PI * 2 - 0.4) * 0.5 + 0.35,
    y: Math.sin(a * Math.PI * 2) * 0.9,
    lid: blink ? 0 : 1,
    brow: Math.sin(a * Math.PI * 2) > 0.55 ? 0.8 : 0,
  });
  return { bg: "#ecece9", svg: s, at: n };
}

/* ---------- the busts ---------- */
const says = (text: string, age: number) => {
  const len = columns(text).length;
  return len <= COLS ? word(text) : word(text, COLS - Math.floor(age * 13));
};
export const saysFor = (text: string) => {
  const len = columns(text).length;
  return len <= COLS ? 2.2 : (len + COLS) / 13;
};
/** text and how long it has been on; point is the pointer on the beard, in dots. */
export function bustA({ time, text, age, look, lid, point }: Talk) {
  const w = text ? says(text, age) : null;
  return bust(
    (c, r) => {
      const near = point ? clamp(1 - Math.hypot(c - point[0], (r - point[1]) * 1) / 5) : 0;
      if (w) return Math.max(w(c, r), 0.1 + near * 0.3);
      return clamp(rest(c, r) * (0.86 + 0.2 * Math.sin(c * 0.5 + r * 0.32 - time * 2.4)) + near * 0.6);
    },
    { ...look, lid },
  );
}
export const bustB = ({ bg, open, look, lid, tilt }: Peek) =>
  hatch(bg, { open, look: { ...look, lid }, lidTilt: tilt });
