// A small pen: everything it draws is a plain string of SVG.

/** A point; a third value of 1 makes it a hard corner. */
export type Point = number[];
type Attributes = Record<string, string | number>;

export const f = (n: number) => Math.round(n * 10) / 10;
/** A curve through points. */
export function thru(pts: Point[], closed = true, t = 0.5) {
  const n = pts.length,
    g = (i: number) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = g(i - 1),
      b = g(i),
      c = g(i + 1),
      e = g(i + 2);
    const len = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const tan = (p: Point, r: Point) => {
      const dx = r[0] - p[0],
        dy = r[1] - p[1],
        l = Math.hypot(dx, dy) || 1;
      return [dx / l, dy / l];
    };
    const tb = b[2] ? [0, 0] : tan(a, c),
      tc = c[2] ? [0, 0] : tan(b, e),
      k = len * t * 0.66;
    if (b[2] && c[2]) d += `L${f(c[0])} ${f(c[1])}`;
    else
      d += `C${f(b[0] + tb[0] * k)} ${f(b[1] + tb[1] * k)} ${f(c[0] - tc[0] * k)} ${f(c[1] - tc[1] * k)} ${f(c[0])} ${f(c[1])}`;
  }
  return d + (closed ? "Z" : "");
}
function sample(pts: Point[], per = 10) {
  const o: Point[] = [];
  const n = pts.length;
  for (let i = 0; i < n - 1; i++) {
    const a = pts[Math.max(0, i - 1)],
      b = pts[i],
      c = pts[i + 1],
      e = pts[Math.min(n - 1, i + 2)];
    for (let s = 0; s < per; s++) {
      const u = s / per,
        u2 = u * u,
        u3 = u2 * u;
      const h = (j: number) =>
        0.5 *
        (2 * b[j] +
          (-a[j] + c[j]) * u +
          (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * u2 +
          (-a[j] + 3 * b[j] - 3 * c[j] + e[j]) * u3);
      o.push([h(0), h(1)]);
    }
  }
  o.push(pts[n - 1]);
  return o;
}
/** A brush line: thin, thick, thin, or any list of widths. */
export function brush(pts: Point[], w = [1, 7, 1]) {
  const p = sample(pts),
    n = p.length,
    L: Point[] = [],
    R: Point[] = [];
  for (let i = 0; i < n; i++) {
    const a = p[Math.max(0, i - 1)],
      b = p[Math.min(n - 1, i + 1)],
      l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
      nx = -(b[1] - a[1]) / l,
      ny = (b[0] - a[0]) / l;
    const u = (i / (n - 1)) * (w.length - 1),
      k = Math.min(w.length - 2, Math.floor(u)),
      v = u - k,
      s = v * v * (3 - 2 * v),
      h = (w[k] * (1 - s) + w[k + 1] * s) / 2;
    L.push([p[i][0] + nx * h, p[i][1] + ny * h]);
    R.unshift([p[i][0] - nx * h, p[i][1] - ny * h]);
  }
  return "M" + [...L, ...R].map((q) => `${f(q[0])} ${f(q[1])}`).join("L") + "Z";
}
export const path = (d: string, fill = "none", o: Attributes = {}) =>
  `<path d="${d}" fill="${fill}"${Object.entries(o)
    .map(([k, v]) => ` ${k}="${v}"`)
    .join("")}/>`;
export const group = (s: string, o: Attributes = {}) =>
  `<g${Object.entries(o)
    .map(([k, v]) => ` ${k}="${v}"`)
    .join("")}>${s}</g>`;
