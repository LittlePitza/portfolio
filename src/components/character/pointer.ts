/** Where the pointer is and how fast it and the page go. One pair of listeners for every drawing. */
export const pointer = { x: 0, y: 0, moved: false, speed: 0, scroll: 0 };

const watchers = new Set<() => void>();
let lastMove = 0;
let lastScroll = 0;
let lastTop = 0;
let calm = 0;

function tell() {
  for (const watcher of watchers) watcher();
  window.clearTimeout(calm);
  calm = window.setTimeout(() => {
    pointer.speed = 0;
    pointer.scroll = 0;
  }, 90);
}

function onMove(event: PointerEvent) {
  if (event.pointerType !== "mouse") return;
  const passed = Math.max(8, event.timeStamp - lastMove);
  pointer.speed =
    pointer.moved && passed < 200 ? Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y) / passed : 0;
  lastMove = event.timeStamp;
  pointer.x = event.clientX;
  pointer.y = event.clientY;
  pointer.moved = true;
  tell();
}

function onScroll(event: Event) {
  const passed = Math.max(8, event.timeStamp - lastScroll);
  pointer.scroll = passed < 200 ? Math.abs(window.scrollY - lastTop) / passed : 0;
  lastScroll = event.timeStamp;
  lastTop = window.scrollY;
  tell();
}

/** Calls back whenever either moves. Returns how to stop. */
export function watch(watcher: () => void) {
  if (watchers.size === 0) {
    document.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  watchers.add(watcher);
  return () => {
    watchers.delete(watcher);
    if (watchers.size > 0) return;
    document.removeEventListener("pointermove", onMove);
    window.removeEventListener("scroll", onScroll);
  };
}
