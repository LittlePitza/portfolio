/** Where the quiff points when the head is straight, in degrees over the horizontal. */
const REST = 58.7;
/** From the middle of the head to the foot of the bars of Initials, as a share of the box. */
const FOOT = 0.226;
/** How far the bars lean before they stop reading as hair. */
const LEAN_MAX = 52;
const LEAN_MIN = 10;

const degrees = (radians: number) => (radians * 180) / Math.PI;

/** The angle from the middle of the head to a point of the screen: 0 is right, 90 is up. */
export function angleTo(perilla: HTMLElement, x: number, y: number) {
  const box = perilla.getBoundingClientRect();
  return degrees(Math.atan2(box.top + box.width / 2 - y, x - (box.left + box.width / 2)));
}

/**
 * Points at a place of the screen: Perilla turns his whole head and Initials leans his hair. When
 * they may flip, they go over the nearer shoulder. Both are set, so changing version needs nothing.
 */
export function pointAt(perilla: HTMLElement, x: number, y: number, flips = false) {
  const angle = angleTo(perilla, x, y);
  const isLeft = flips && Math.abs(angle) > 90;
  const turn = (((((isLeft ? 180 - REST : REST) - angle + 540) % 360) + 360) % 360) - 180;
  const box = perilla.getBoundingClientRect();
  const across = (x - (box.left + box.width / 2)) * (isLeft ? -1 : 1);
  const lean = degrees(Math.atan2(across, Math.max(1, box.top + box.width * (0.5 - FOOT) - y)));
  perilla.style.setProperty("--flip", isLeft ? "-1" : "1");
  perilla.style.setProperty("--turn", `${turn.toFixed(1)}deg`);
  perilla.style.setProperty(
    "--lean",
    `${Math.max(flips ? LEAN_MIN : -LEAN_MAX, Math.min(LEAN_MAX, lean)).toFixed(1)}deg`,
  );
}
