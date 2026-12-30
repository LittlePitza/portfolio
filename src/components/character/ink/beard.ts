import { thru, brush, path, group, f, type Point } from "./pen";
import { COLS, ROWS, type Level } from "./letters";

/** Where the eyes point, -1 to 1; how open they are; how far the brows drop. */
export interface Look {
  x?: number;
  y?: number;
  lid?: number;
  brow?: number;
}
interface Pose {
  neck: Point;
  hip: Point;
  grip: Point;
  feet: Point[];
  level: Level;
  look?: Look;
  flare?: number;
  tilt?: number;
  id?: string;
}
export const K = "#141414",
  W = "#f6f6f3",
  O = "#f04010";
const o = { stroke: K, "stroke-width": 9, "stroke-linejoin": "round", "stroke-linecap": "round" };
export const rest = (_: number, r: number, n = ROWS) => 0.3 + 0.42 * Math.max(0, (r / n - 0.25) / 0.75);
export const BIG = [12, 12, 20.6];
/** Three quarters, with a beard that is a screen. */
export function head(level: Level, look: Look = {}, skin = W, uid = "s", grid = [COLS, ROWS, 11.4]) {
  const [GC, GR, st] = grid;
  const face = thru([
    [205, 180, 1],
    [392, 160, 1],
    [404, 246],
    [393, 276],
    [406, 312],
    [402, 400],
    [380, 480, 1],
    [300, 505, 1],
    [215, 455],
    [190, 330],
  ]);
  const beard = thru([
    [186, 246, 1],
    [220, 250, 1],
    [228, 316],
    [256, 348],
    [298, 342],
    [332, 326, 1],
    [368, 342],
    [410, 318, 1],
    [422, 360],
    [424, 500],
    [414, 566, 1],
    [340, 598],
    [250, 586, 1],
    [196, 520],
    [178, 400],
  ]);
  const hair = thru([
    [184, 316, 1],
    [172, 240],
    [142, 178, 1],
    [166, 122],
    [226, 76],
    [316, 46],
    [400, 52],
    [486, 26, 1],
    [454, 84],
    [414, 118, 1],
    [466, 114, 1],
    [432, 168],
    [398, 216, 1],
    [352, 186],
    [300, 190],
    [250, 220],
    [222, 262, 1],
    [212, 316, 1],
  ]);
  const nose = thru(
    [
      [344, 258, 1],
      [370, 292],
      [436, 336, 1],
      [412, 358],
      [352, 352, 1],
    ],
    false,
  );
  const lid = look.lid ?? 1,
    b = look.brow ?? 0;
  let s = path(face, skin, o);
  s +=
    path(
      thru([
        [200, 292, 1],
        [168, 272],
        [146, 298],
        [158, 342],
        [192, 352, 1],
      ]),
      skin,
      o,
    ) +
    path(
      brush(
        [
          [164, 296],
          [178, 302],
          [172, 326],
        ],
        [2, 6, 2],
      ),
      K,
    );
  s += path(beard, K);
  const a = 0.035;
  let d = "";
  for (let r = 0; r < GR; r++)
    for (let c = 0; c < GC; c++) {
      const u = (c - (GC - 1) / 2) * st,
        v = (r - (GR - 1) / 2) * st,
        x = 304 + u * Math.cos(a) - v * Math.sin(a),
        y = 462 + u * Math.sin(a) + v * Math.cos(a);
      if (y < 378 && x > 306) continue;
      d += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(st * (0.05 + Math.min(1, level(c, r)) * 0.385))}"/>`;
    }
  const inner = thru([
    [191, 290, 1],
    [218, 322],
    [254, 362],
    [300, 356],
    [330, 344, 1],
    [368, 356],
    [404, 336, 1],
    [413, 366],
    [415, 498],
    [406, 558, 1],
    [340, 589],
    [254, 578, 1],
    [204, 516],
    [187, 400],
  ]);
  s += `<clipPath id="${uid}"><path d="${inner}"/></clipPath>` + group(d, { fill: skin, "clip-path": `url(#${uid})` });
  s += path(
    brush(
      [
        [326, 374],
        [356, 372],
        [392, 366],
      ],
      [2, 8, 2],
    ),
    skin,
  );
  const lx = (look.x ?? 0) * 8,
    ly = (look.y ?? 0) * 3;
  if (lid > 0.3) {
    s +=
      path(
        brush(
          [
            [250, 284],
            [286, 272],
            [326, 284],
          ],
          [3, 10, 5],
        ),
        K,
      ) +
      path(`M${f(280 + lx)} ${f(278 + ly)}a15 ${f(15 * lid)} 0 0 0 30 2z`, K) +
      path(
        brush(
          [
            [368, 280],
            [386, 273],
            [405, 280],
          ],
          [4, 9, 3],
        ),
        K,
      ) +
      path(`M${f(378 + lx * 0.6)} ${f(278 + ly)}a11 ${f(14 * lid)} 0 0 0 22 0z`, K);
  } else
    s +=
      path(
        brush(
          [
            [250, 284],
            [288, 294],
            [326, 284],
          ],
          [3, 9, 4],
        ),
        K,
      ) +
      path(
        brush(
          [
            [368, 282],
            [386, 289],
            [405, 281],
          ],
          [4, 8, 3],
        ),
        K,
      );
  s += path(
    brush(
      [
        [262, 308],
        [286, 314],
        [310, 307],
      ],
      [1, 4, 1],
    ),
    K,
  );
  s += group(
    path(
      thru([
        [236, 254, 1],
        [262, 226, 1],
        [336, 236, 1],
        [332, 258, 1],
        [268, 250],
      ]),
      K,
    ) +
      path(
        thru([
          [362, 244, 1],
          [418, 232, 1],
          [416, 254, 1],
          [366, 262, 1],
        ]),
        K,
      ),
    { transform: `translate(0 ${f(b * 12)})` },
  );
  s += path(nose, skin, { ...o, "stroke-width": 8 });
  s +=
    path(hair, K) +
    path(
      brush(
        [
          [190, 194],
          [246, 118],
          [352, 82],
        ],
        [1, 9, 1],
      ),
      skin,
    ) +
    path(
      brush(
        [
          [222, 212],
          [276, 152],
          [376, 116],
        ],
        [1, 6, 1],
      ),
      skin,
    );
  return s;
}
export const balls = (n: number, p: (u: number) => Point) =>
  group(
    Array.from({ length: n + 1 }, (_, i) => {
      const [x, y] = p(i / n);
      return `<circle cx="${f(x)}" cy="${f(y)}" r="5.6"/>`;
    }).join(""),
    { fill: W },
  );
export function bust(level: Level, look?: Look, skin = W) {
  const L = thru([
      [212, 560, 1],
      [120, 592],
      [52, 672],
      [14, 840, 1],
      [250, 840, 1],
    ]),
    R = thru([
      [392, 560, 1],
      [470, 584],
      [528, 650],
      [566, 840, 1],
      [360, 840, 1],
    ]);
  let s =
    path(L, O, o) +
    path(R, O, o) +
    path(
      thru([
        [214, 600, 1],
        [404, 600, 1],
        [432, 840, 1],
        [206, 840, 1],
      ]),
      K,
    );
  for (const [x, b] of [
    [60, 740],
    [92, 700],
    [126, 680],
    [160, 690],
  ])
    s += path(
      brush(
        [
          [x + 18, b - 30],
          [x + 4, b + 60],
          [x, 840],
        ],
        [1, 4, 2],
      ),
      K,
    );
  for (const [x, b] of [
    [462, 690],
    [494, 690],
    [526, 720],
  ])
    s += path(
      brush(
        [
          [x - 8, b - 20],
          [x + 6, b + 60],
          [x + 12, 840],
        ],
        [1, 4, 2],
      ),
      K,
    );
  s +=
    path(
      thru([
        [232, 470, 1],
        [392, 470, 1],
        [388, 600],
        [310, 640],
        [238, 604],
      ]),
      skin,
      o,
    ) +
    path(
      thru([
        [236, 560, 1],
        [390, 560, 1],
        [384, 612],
        [310, 628],
        [240, 600],
      ]),
      K,
    );
  s +=
    path(
      thru([
        [222, 560, 1],
        [162, 598, 1],
        [214, 724, 1],
        [262, 636, 1],
      ]),
      O,
      o,
    ) +
    path(
      thru([
        [392, 566, 1],
        [442, 600, 1],
        [406, 724, 1],
        [360, 640, 1],
      ]),
      O,
      o,
    );
  return s + head(level, look, skin) + balls(20, (u) => [236 + u * 140, 640 + Math.sin(u * Math.PI) * 110]);
}
/* ---------- the whole figure, hanging from the chain ---------- */
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export function ik(a: Point, c: Point, l1: number, l2: number, side: number): Point {
  const dx = c[0] - a[0],
    dy = c[1] - a[1],
    d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5);
  const g = Math.atan2(dy, dx),
    q = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)) * side;
  return [a[0] + Math.cos(g + q) * l1, a[1] + Math.sin(g + q) * l1];
}
export function limb(p: Point[], w: number[], fill: string, ow = 9, cap = 0) {
  const n: Point[] = [],
    m: Point[] = [];
  for (let i = 0; i < p.length; i++) {
    const a = p[Math.max(0, i - 1)],
      b = p[Math.min(p.length - 1, i + 1)],
      l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
      x = -(b[1] - a[1]) / l,
      y = (b[0] - a[0]) / l;
    n.push([p[i][0] + (x * w[i]) / 2, p[i][1] + (y * w[i]) / 2, (i === 0 && !cap) || i === p.length - 1 ? 1 : 0]);
    m.unshift([p[i][0] - (x * w[i]) / 2, p[i][1] - (y * w[i]) / 2, (i === 0 && !cap) || i === p.length - 1 ? 1 : 0]);
  }
  if (cap) {
    const l = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]) || 1;
    m.push([p[0][0] - ((p[1][0] - p[0][0]) / l) * w[0] * 0.42, p[0][1] - ((p[1][1] - p[0][1]) / l) * w[0] * 0.42]);
  }
  return path(thru([...n, ...m], true, 0.42), fill, { ...o, "stroke-width": ow });
}
function shoe(x: number, y: number, a: number) {
  return group(
    path(
      thru([
        [-26, -34, 1],
        [20, -34, 1],
        [26, -14],
        [66, 0],
        [82, 20],
        [80, 34, 1],
        [-32, 34, 1],
        [-32, 0],
      ]),
      W,
      o,
    ) +
      path(`M-32 22L81 22`, "none", { ...o, "stroke-width": 6 }) +
      path(
        brush(
          [
            [24, -12],
            [34, -22],
          ],
          [6, 4],
        ),
        K,
      ) +
      path(
        brush(
          [
            [38, -6],
            [48, -16],
          ],
          [6, 4],
        ),
        K,
      ) +
      path(
        thru([
          [-26, -6, 1],
          [-8, -6],
          [-10, 18, 1],
          [-32, 18, 1],
        ]),
        O,
      ) +
      path(`M-26 -34L-26 -6`, "none", o),
    { transform: `translate(${f(x)} ${f(y)}) rotate(${f(a)})` },
  );
}
/** Hanging from the chain, or standing by it. */
export function figure(q: Pose) {
  const {
    neck: [nx, ny],
    hip: [hx, hy],
    grip: [gx, gy],
    feet,
    level,
    look,
  } = q;
  const skin = W;
  let s = "";
  const sL = [nx - 92, ny + 52],
    sR = [nx + 84, ny + 46],
    hL = [hx - 30, hy],
    hR = [hx + 34, hy];
  const arm = (sh: Point, side: number, g: Point) => {
    const e = ik(sh, g, 262, 236, side),
      k = 0.42,
      m = [mix(e[0], g[0], k), mix(e[1], g[1], k)];
    return (
      limb([[mix(e[0], g[0], 0.1), mix(e[1], g[1], 0.1)], g], [44, 34], skin) +
      limb([sh, e, m], [86, 70, 62], O, 9, 1) +
      path(
        brush(
          [
            [mix(sh[0], e[0], 0.45), mix(sh[1], e[1], 0.45)],
            [mix(e[0], m[0], 0.1), mix(e[1], m[1], 0.1)],
          ],
          [1, 5],
        ),
        K,
      )
    );
  };
  const fist = (x: number, y: number) =>
    group(
      path(
        thru([
          [-34, -24, 1],
          [26, -28],
          [36, -8],
          [32, 22],
          [-26, 28],
          [-38, 6],
        ]),
        skin,
        o,
      ) +
        [-10, 2, 14].map((v) => path(`M4 ${v}L33 ${v - 2}`, "none", { ...o, "stroke-width": 5 })).join("") +
        path(
          brush(
            [
              [-28, -16],
              [-2, -12],
              [8, -22],
            ],
            [5, 7, 4],
          ),
          K,
        ),
      { transform: `translate(${f(x)} ${f(y)})` },
    );
  // far arm, chain, legs, body, head, near arm
  s += arm(sR, -1, [gx + 10, gy + 26]) + arm(sL, 1, [gx - 6, gy - 18]);
  for (const [i, h] of [
    [1, hR],
    [0, hL],
  ] as [number, Point][]) {
    const [fx, fy, fr] = feet[i],
      an = [fx, fy - 34],
      k = ik(h, an, 150, 146, -1);
    s +=
      limb([k, [mix(k[0], an[0], 0.98), mix(k[1], an[1], 0.98)]], [30, 30], i ? O : W) +
      limb([h, k, [mix(k[0], an[0], 0.72), mix(k[1], an[1], 0.72)]], [74, 60, 54], K) +
      path(
        brush(
          [
            [mix(h[0], k[0], 0.5) + 8, mix(h[1], k[1], 0.5)],
            [k[0] + 10, k[1]],
          ],
          [1, 4],
        ),
        W,
      ) +
      shoe(fx, fy, fr);
  }
  const fl = q.flare ?? 0,
    torso = thru([
      [nx - 56, ny + 4, 1],
      [nx - 104, ny + 34],
      [mix(nx, hx, 0.55) - 92, mix(ny, hy, 0.5)],
      [hx - 94 - fl, hy + 44, 1],
      [hx + 2, hy + 30],
      [hx + 96 + fl, hy + 38, 1],
      [mix(nx, hx, 0.55) + 88, mix(ny, hy, 0.5)],
      [nx + 94, ny + 30],
      [nx + 56, ny + 2, 1],
    ]);
  s +=
    path(torso, O, o) +
    path(
      thru([
        [nx - 44, ny + 10, 1],
        [nx + 44, ny + 10, 1],
        [hx + 40, hy + 22, 1],
        [hx - 24, hy + 24, 1],
      ]),
      K,
    );
  const at = (u: number, v: number) => [mix(nx, hx, u) + v, mix(ny, hy, u)];
  for (const v of [-84, -66, -48, 60, 76])
    s += path(brush([at(0.42, v * 0.96), at(0.72, v * 0.94), at(1.08, v * (1 + fl / 110))], [1, 4, 1]), K);
  s += balls(12, (u) => [nx - 42 + u * 84, ny + 36 + Math.sin(u * Math.PI) * 78]);
  s += group(head(level, look, skin, q.id ?? "f", BIG), {
    transform: `translate(${f(nx - 304 * 0.62)} ${f(ny - 560 * 0.62)}) rotate(${f(q.tilt ?? 0)} 304 560) scale(.62)`,
  });
  s += fist(gx + 12, gy + 30) + fist(gx - 2, gy - 22);
  return s;
}
