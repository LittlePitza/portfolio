/** Preserve the browser's open-in-new-tab, download, and external-link behavior. */
export function shouldHandleNavigation(event: {
  defaultPrevented: boolean;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  button: number;
  currentTarget: HTMLAnchorElement;
}) {
  const link = event.currentTarget;
  return !event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
    && event.button === 0 && !link.hasAttribute("download") && (!link.target || link.target === "_self")
    && link.origin === window.location.origin;
}

/** Move keyboard reading position with the new page without disturbing its scroll. */
export function focusPageContent(hash = "") {
  const target = (hash ? document.getElementById(hash) : null) ?? document.querySelector<HTMLElement>("main");
  if (!target) return;
  if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
  target.focus({ preventScroll: true });
}
