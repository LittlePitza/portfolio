import { thru, brush, path, group, f } from "./pen";
import { K, W, O, ik, limb, type Look } from "./beard";
import type { Point } from "./pen";
const o = { stroke: K, "stroke-width": 11, "stroke-linejoin": "round", "stroke-linecap": "round" };
const slot = (x: number, y: number, a: number, r = 17) =>
  group(
    `<circle r="${r}" fill="${W}" stroke="${K}" stroke-width="7"/>` +
      path(`M${-r + 5} 0L${r - 5} 0`, "none", { stroke: K, "stroke-width": 7 }),
    { transform: `translate(${f(x)} ${f(y)}) rotate(${a})` },
  );
/** A loose screw held in the lips, head out. */
const loose = (x: number, y: number, a: number) =>
  group(
    path("M-4 -9H60V9H-4Z", W, { ...o, "stroke-width": 8 }) +
      path("M14 -9L20 9M28 -9L34 9M42 -9L48 9", "none", { ...o, "stroke-width": 5 }) +
      path(
        thru([
          [60, -27, 1],
          [80, -20],
          [88, 0],
          [80, 20],
          [60, 27, 1],
        ]),
        W,
        { ...o, "stroke-width": 8 },
      ) +
      path("M73 -23V23", "none", { ...o, "stroke-width": 5 }),
    { transform: `translate(${x} ${y}) rotate(${a})` },
  );
/** Wide, round, caught in the act. Around 0,0; shut is how flat the hair sits. */
export function headB({ x = 0, y = 0, lid = 1, brow = 0 }: Look = {}, skin = W) {
  let s = "";
  s += group(
    path("M-7 -150H7V-30H-7Z", W, { ...o, "stroke-width": 8 }) +
      path(
        thru([
          [-19, -36, 1],
          [19, -36, 1],
          [24, 0],
          [17, 62, 1],
          [-17, 62, 1],
          [-24, 0],
        ]),
        O,
        o,
      ) +
      path("M0 -18V42", "none", { ...o, "stroke-width": 5 }),
    { transform: "translate(226 -30) rotate(24)" },
  );
  // ears low and big
  for (const m of [-1, 1])
    s += group(
      path(
        thru([
          [158, -34, 1],
          [196, -58],
          [230, -20],
          [210, 34],
          [158, 44, 1],
        ]),
        skin,
        o,
      ) +
        path(
          brush(
            [
              [178, -22],
              [206, -16],
              [192, 14],
            ],
            [3, 8, 3],
          ),
          K,
        ),
      { transform: `scale(${m} 1)` },
    );
  s += path(
    thru([
      [-170, -100],
      [-120, -190],
      [0, -214],
      [120, -190],
      [170, -100],
      [174, 40],
      [-174, 40],
    ]),
    skin,
    o,
  );
  // a shovel of a beard with a clean edge, dots in rows
  const b = thru([
    [-184, -60, 1],
    [-150, -56, 1],
    [-140, 6],
    [-88, 34],
    [-46, 22, 1],
    [0, 40],
    [46, 22, 1],
    [88, 34],
    [140, 6],
    [150, -56, 1],
    [184, -60, 1],
    [196, 60],
    [164, 190],
    [84, 262],
    [0, 280],
    [-84, 262],
    [-164, 190],
    [-196, 60],
  ]);
  s += path(b, K);
  let d = "";
  for (let r = 0; r < 9; r++) {
    const yy = 62 + r * 24,
      w = [178, 176, 172, 164, 152, 136, 114, 84, 40][r];
    for (let k = -9; k <= 9; k++) {
      const xx = (k + (r % 2) * 0.5) * 22,
        arc = Math.pow(xx / 190, 2) * -34;
      if (Math.abs(xx) > w) continue;
      if (yy + arc < 112 && Math.abs(xx) < 76) continue;
      if (xx > 10 && xx < 150 && Math.abs(yy + arc - (84 + (xx - 20) * 0.45)) < 38) continue;
      d += `<circle cx="${f(xx)}" cy="${f(yy + arc + 4)}" r="${f(5.6 - r * 0.36)}"/>`;
    }
  }
  s += group(d, { fill: skin });
  // lips shut on the missing screw
  s +=
    path(
      thru([
        [-52, 74, 1],
        [-24, 66],
        [0, 72],
        [24, 66],
        [52, 74, 1],
        [24, 96],
        [-24, 96],
      ]),
      skin,
      { ...o, "stroke-width": 8 },
    ) +
    path(
      brush(
        [
          [-46, 78],
          [0, 83],
          [46, 78],
        ],
        [2, 6, 2],
      ),
      K,
    ) +
    group(loose(20, 84, 24), { transform: "translate(0 0)" });
  // small eyes, far apart
  for (const m of [-1, 1]) {
    const ex = m * 72;
    s +=
      lid > 0.3
        ? path(
            brush(
              [
                [ex - 34, -46],
                [ex, -58],
                [ex + 34, -46],
              ],
              [4, 9, 4],
            ),
            K,
          ) + `<ellipse cx="${f(ex + x * 15)}" cy="${f(-34 + y * 9)}" rx="12" ry="${f(17 * lid)}" fill="${K}"/>`
        : path(
            brush(
              [
                [ex - 34, -40],
                [ex, -32],
                [ex + 34, -40],
              ],
              [4, 10, 4],
            ),
            K,
          );
    s += group(
      path(
        thru([
          [-40, 8, 1],
          [-34, -20, 1],
          [34, -26, 1],
          [42, -2, 1],
          [0, -4],
        ]),
        K,
      ),
      { transform: `translate(${ex} ${f(-92 - brow * 16)}) scale(${m} 1) rotate(${f(-brow * 6)})` },
    );
  }
  // nose: one big thumb
  s +=
    path(
      thru(
        [
          [-20, -40, 1],
          [-34, 4],
          [-30, 40],
          [0, 54],
          [30, 40],
          [34, 4],
          [20, -40, 1],
        ],
        false,
      ),
      skin,
      o,
    ) +
    path(
      brush(
        [
          [-10, 30],
          [4, 36],
          [16, 28],
        ],
        [1, 5, 1],
      ),
      K,
    );
  // hair: one slab swept to his left
  s += path(
    thru([
      [-184, -52, 1],
      [-204, -130],
      [-168, -214],
      [-60, -262],
      [80, -262],
      [190, -226],
      [250, -236, 1],
      [226, -190],
      [240, -178, 1],
      [204, -140],
      [184, -54, 1],
      [160, -116, 1],
      [60, -150],
      [-60, -138],
      [-130, -150, 1],
      [-158, -110],
    ]),
    K,
  );
  s +=
    path(
      brush(
        [
          [-150, -168],
          [-60, -222],
          [80, -222],
        ],
        [1, 10, 1],
      ),
      skin,
    ) +
    path(
      brush(
        [
          [-96, -164],
          [10, -190],
          [140, -184],
        ],
        [1, 7, 1],
      ),
      skin,
    );
  return s;
}
/** The hatch: open 0..1. */
const gear = (x: number, y: number, r: number) => {
  let p = "";
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5;
    for (const [d, k] of [
      [-0.2, 1],
      [-0.13, 1.22],
      [0.13, 1.22],
      [0.2, 1],
    ])
      p += (p ? "L" : "M") + f(x + Math.cos(a + d) * r * k) + " " + f(y + Math.sin(a + d) * r * k);
  }
  return (
    path(p + "Z", "none", { ...o, "stroke-width": 8 }) +
    `<circle cx="${x}" cy="${y}" r="${f(r * 0.36)}" fill="none" stroke="${K}" stroke-width="8"/>`
  );
};
export const shade = (h: string, k = 0.42) =>
  "#" +
  [1, 3, 5]
    .map((i) =>
      Math.round(parseInt(h.slice(i, i + 2), 16) * (1 - k))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");
export function hatch(bg: string, q: { open?: number; look?: Look; lidTilt?: number } = {}) {
  const dark = shade(bg);
  const { open = 1, look = {}, lidTilt = -6 } = q;
  const dy = (1 - open) * 430;
  let s =
    path("M110 330H690V730H110Z", dark, { ...o }) +
    gear(214, 470, 64) +
    gear(610, 600, 46) +
    path("M560 340C560 420 640 430 640 500", "none", { ...o, "stroke-width": 9 });
  s += `<clipPath id="h"><path d="M-80 -400H880V730H-80Z"/></clipPath>`;
  const m =
    path(
      thru([
        [190, 640, 1],
        [120, 690],
        [104, 820, 1],
        [696, 820, 1],
        [680, 690],
        [610, 640, 1],
      ]),
      O,
      o,
    ) +
    path(
      thru([
        [300, 600, 1],
        [500, 600, 1],
        [540, 820, 1],
        [260, 820, 1],
      ]),
      K,
    ) +
    group(headB(look), { transform: "translate(400 404)" });
  s += group(group(m, { transform: `translate(0 ${f(dy)})` }), { "clip-path": "url(#h)" });
  // the lid sits on his hair, one screw short
  const ly = (1 - open) * 350,
    la = lidTilt * Math.min(1, open * 1.4);
  s += group(
    path("M100 60H700V178H100Z", bg, o) +
      path("M100 178H700V206H100Z", K, o) +
      slot(134, 94, 20) +
      slot(666, 94, 70) +
      slot(666, 146, -30) +
      `<circle cx="134" cy="146" r="11" fill="${K}"/>`,
    { transform: `translate(0 ${f(ly + (1 - open) * 118)}) rotate(${f(la)} 400 180)` },
  );
  s += path("M70 730H730", "none", { ...o, "stroke-width": 13 });
  const h = Math.min(1, Math.max(0, (open - 0.15) / 0.2));
  if (h > 0.25)
    for (const [X, m] of [
      [196, 1],
      [604, -1],
    ]) {
      let k = "";
      for (let i = 0; i < 4; i++) {
        const l = [34, 42, 40, 30][i],
          xx = (i - 1.5) * 29;
        k += path(
          thru([
            [xx - 14, -44, 1],
            [xx - 14, l - 12],
            [xx, l],
            [xx + 14, l - 12],
            [xx + 14, -44, 1],
          ]),
          W,
          { ...o, "stroke-width": 8 },
        );
      }
      k =
        path(
          thru([
            [-60, -30, 1],
            [-54, -58],
            [0, -70],
            [54, -58],
            [62, -30, 1],
          ]),
          W,
          { ...o, "stroke-width": 8 },
        ) + k;
      s += group(k, { transform: `translate(${X} ${f(736 + (1 - h) * 20)}) scale(${m} ${f(h)})` });
    }
  return s;
}
/** Turning the crank: a 0..1 around. */
export function crank(a: number, look: Look = {}, skin = W) {
  const t = a * Math.PI * 2,
    cx = 566,
    cy = 726,
    R = 92,
    hx = cx + Math.cos(t) * R,
    hy = cy + Math.sin(t) * R;
  const lean = Math.cos(t),
    low = Math.sin(t);
  const hip: Point = [290 + lean * 14, 826 + low * 18],
    neck = [318 + lean * 48, 640 + low * 44];
  let s = "";
  const arm = (sh: Point, g: Point, l1: number, l2: number, side: number) => {
    const e = ik(sh, g, l1, l2, side);
    const m = [e[0] + (g[0] - e[0]) * 0.3, e[1] + (g[1] - e[1]) * 0.3];
    return limb([m, g], [44, 38], skin, 11) + limb([sh, e, m], [86, 74, 68], O, 11, 1);
  };
  s += arm([neck[0] + 104, neck[1] + 54], [hx + 4, hy - 14], 130, 126, 1);
  for (const [fx, m] of [
    [430, 1],
    [160, -1],
  ]) {
    const h = [hip[0] + m * 42, hip[1]],
      an = [fx, 1010],
      k = ik(h, an, 112, 108, -m);
    s +=
      limb([k, an], [38, 38], m > 0 ? W : O, 11) +
      limb([h, k, [k[0] + (an[0] - k[0]) * 0.6, k[1] + (an[1] - k[1]) * 0.6]], [100, 84, 80], K, 11);
    s += group(
      path(
        thru([
          [-32, -26, 1],
          [28, -26, 1],
          [60, 2],
          [82, 30],
          [78, 44, 1],
          [-40, 44, 1],
          [-38, 0],
        ]),
        W,
        o,
      ) +
        path("M-40 28H80", "none", { ...o, "stroke-width": 8 }) +
        path(
          brush(
            [
              [20, -8],
              [36, -18],
            ],
            [7, 5],
          ),
          K,
        ) +
        path(
          brush(
            [
              [36, 4],
              [52, -6],
            ],
            [7, 5],
          ),
          K,
        ),
      { transform: `translate(${fx} 1036) scale(${m} 1)` },
    );
  }
  const [nx, ny] = neck,
    [px, py] = hip;
  s += path(
    thru([
      [nx - 84, ny - 10, 1],
      [nx - 142, ny + 36],
      [(nx + px) / 2 - 140, (ny + py) / 2 + 10],
      [px - 142, py + 46, 1],
      [px, py + 30],
      [px + 138, py + 42, 1],
      [(nx + px) / 2 + 134, (ny + py) / 2 + 10],
      [nx + 140, ny + 34],
      [nx + 84, ny - 10, 1],
    ]),
    O,
    o,
  );
  s += path(
    thru([
      [nx - 54, ny, 1],
      [nx + 58, ny, 1],
      [px + 52, py + 28, 1],
      [px - 38, py + 28, 1],
    ]),
    K,
  );
  for (const v of [-112, -88, -64, 86, 108])
    s += path(
      brush(
        [
          [nx + (px - nx) * 0.45 + v, ny + (py - ny) * 0.45],
          [nx + (px - nx) * 0.75 + v, ny + (py - ny) * 0.75],
          [px + v, py + 28],
        ],
        [1, 6, 1],
      ),
      K,
    );
  s += group(headB(look, skin), {
    transform: `translate(${f(nx + lean * 8)} ${f(ny - 176)}) rotate(${f(lean * 7)}) scale(.82)`,
  });
  s +=
    `<circle cx="${cx}" cy="${cy}" r="34" fill="${W}" stroke="${K}" stroke-width="11"/>` +
    path(`M${cx} ${cy}L${f(hx)} ${f(hy)}`, "none", { ...o, "stroke-width": 36 }) +
    path(`M${cx} ${cy}L${f(hx)} ${f(hy)}`, "none", { stroke: W, "stroke-width": 15, "stroke-linecap": "round" }) +
    `<circle cx="${cx}" cy="${cy}" r="9" fill="${K}"/>`;
  s += arm([nx - 96, ny + 74], [hx - 18, hy + 16], 176, 168, -1);
  s += group(
    [0, 1]
      .map((j) =>
        group(
          path(
            thru([
              [-34, -22, 1],
              [20, -24],
              [32, -4],
              [24, 20],
              [-28, 22],
              [-38, 2],
            ]),
            skin,
            o,
          ) + [-9, 4].map((v) => path(`M2 ${v}H28`, "none", { ...o, "stroke-width": 6 })).join(""),
          { transform: `translate(${j ? -16 : 8} ${j ? 22 : -16})` },
        ),
      )
      .join(""),
    { transform: `translate(${f(hx)} ${f(hy)})` },
  );
  return s;
}
