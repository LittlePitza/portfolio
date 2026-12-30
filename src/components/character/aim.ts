/** Where the quiff points when the head is straight, in degrees over the horizontal. */
const REST = 58.7;

const degrees = (radians: number) => (radians * 180) / Math.PI;

/** The angle from the middle of the head to a point of the screen: 0 is right, 90 is up. */
export function angleTo(perilla: HTMLElement, x: number, y: number) {
  const box = perilla.getBoundingClientRect();
  return degrees(Math.atan2(box.top + box.width / 2 - y, x - (box.left + box.width / 2)));
}

/** Turns the head until the quiff points at an angle. When he may, he looks over the nearer shoulder. */
export function turnTo(perilla: HTMLElement, angle: number, flips = false) {
  const isLeft = flips && Math.abs(angle) > 90;
  const turn = (((((isLeft ? 180 - REST : REST) - angle + 540) % 360) + 360) % 360) - 180;
  perilla.style.setProperty("--flip", isLeft ? "-1" : "1");
  perilla.style.setProperty("--turn", `${turn.toFixed(1)}deg`);
}
