"use client";

import Link, { type LinkProps } from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import { DUR, EASE, prefersReducedMotion } from "@/lib/motion";
import { focusPageContent, shouldHandleNavigation } from "@/lib/navigation";
import { checkForUpdate, isStale } from "@/lib/version";
import { Perilla } from "@/components/character/Perilla";
import { enterStep } from "@/components/ui/enterStep";
import styles from "./curtain.module.css";

interface CurtainApi {
  /**
   * Navigate to `href` behind the curtain, which names the destination `title`. Given the
   * cover that was pressed, it grows into the case page instead and no curtain comes up.
   */
  go: (href: string, title: string, cover?: HTMLElement | null) => void;
  /** Navigate straight away, with no curtain: language switches and same-page links. */
  jump: (href: string) => void;
}

/** Without a Curtain above (a page drawn outside the layout) links still navigate, plainly. */
const leave = (href: string) => window.location.assign(href);

const CurtainContext = createContext<CurtainApi>({ go: leave, jump: leave });

/** The navigation API of the nearest Curtain. */
export function useCurtain() {
  return useContext(CurtainContext);
}

/** Least time the curtain holds after rising, so the destination can be read. */
const MIN_WAIT = 0.3;
/** How far round the dial goes while the panel rises and holds. */
const DIAL_HOLD = 0.7;
/** Where it creeps to, and how slowly, while a late route is still on its way. */
const DIAL_LATE = 0.92;
const DIAL_LATE_S = 4;
/** The dots of the dial, from one end of the turn to the other. */
const DOTS = Array.from({ length: 13 }, (_, index) => index);
/** If the route never arrives, lift the curtain anyway after this long. */
const SAFETY_MS = 6000;
/** How long a navigation waits for the version check before going ahead inside the app. */
const VERSION_WAIT_MS = 180;
/** The view transition's name for the cover that travels (globals.css). */
const TRAVEL_NAME = "cover";
/** The page holds still while the route arrives; past this it changes without a trip. */
const TRAVEL_WAIT_MS = 1500;

/** Whether this cover can travel: the browser knows how, and there is something to see leave. */
function canTravel(cover: HTMLElement | null | undefined): cover is HTMLElement {
  if (!cover || typeof document.startViewTransition !== "function") return false;
  const box = cover.getBoundingClientRect();
  return box.width > 0 && box.bottom > 0 && box.top < window.innerHeight;
}

/** The cover of the case page now on screen, marked so it does not enter a second time. */
function arrivedCover() {
  const cover = document.querySelector<HTMLElement>("[data-case-cover] [data-plate]");
  cover?.closest("[data-enter-view]")?.setAttribute("data-travelled", "");
  return cover;
}

/** The cover a link names (`data-plate-of`, an id), the one it shows, or its project's. */
function coverOf(link: HTMLElement) {
  const named = link.dataset.plateOf ? document.getElementById(link.dataset.plateOf) : null;
  return named?.querySelector<HTMLElement>("[data-plate]")
    ?? link.querySelector<HTMLElement>("[data-plate]")
    ?? link.closest("[data-item]")?.querySelector<HTMLElement>("[data-plate]")
    ?? null;
}

/** The destination's hash target, or the top of the page. */
function scrollToDestination(hash: string) {
  const target = hash ? document.getElementById(hash) : null;
  if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
  else window.scrollTo({ top: 0, behavior: "instant" });
}

interface Props {
  children: React.ReactNode;
  /** Announced while the curtain is up; `{page}` becomes the destination's title. */
  loadingLabel: string;
}

/**
 * Page to page behind a paper curtain. It rises with the destination's
 * title, holds while Perilla turns like a dial until every dot is lit, and leaves
 * through the top once the new route has rendered. Back and forward, same-page links,
 * language switches and reduced motion navigate at once instead. A newer deployment
 * turns the navigation into a full load, and a route that never arrives lifts it after
 * SAFETY_MS. GSAP moves the panel and one number, `--dial`, which the stylesheet reads.
 *
 * A pressed cover skips the curtain: it travels into the case page with a view transition
 * (docs/03-modelos.md), and a browser without them gets the curtain as before.
 */
export function Curtain({ children, loadingLabel }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const [destination, setDestination] = useState({ title: "", run: 0 });

  const pending = useRef<string | null>(null);
  const raised = useRef(false);
  const routeReady = useRef(false);
  const lowering = useRef(false);
  const lastPath = useRef(pathname);
  const travelling = useRef(false);
  /** Set while a cover travels: called once the new route has rendered. */
  const arrive = useRef<(() => void) | null>(null);
  const mounted = useRef(true);
  const safety = useRef<number | undefined>(undefined);
  const scene = useRef<gsap.core.Timeline | null>(null);
  const creep = useRef<gsap.core.Tween | null>(null);
  const dial = useRef({ value: 0 });

  /** Turn the dial to where it is. */
  const paint = useCallback(() => {
    panel.current?.style.setProperty("--dial", dial.current.value.toFixed(3));
  }, []);

  const finish = useCallback(
    (hash: string) => {
      const el = panel.current;
      pending.current = null;
      lowering.current = false;
      if (el) gsap.set(el, { visibility: "hidden", pointerEvents: "none" });
      dial.current.value = 0;
      paint();
      setDestination((current) => ({ ...current, title: "" }));
      focusPageContent(hash);
    },
    [paint],
  );

  const lower = useCallback(() => {
    const el = panel.current;
    if (!el || !pending.current || lowering.current) return;
    const hash = new URL(pending.current, window.location.origin).hash.slice(1);
    lowering.current = true;
    raised.current = false;
    routeReady.current = false;
    window.clearTimeout(safety.current);
    creep.current?.kill();
    scrollToDestination(hash);

    scene.current = gsap
      .timeline({ defaults: { ease: EASE }, onComplete: () => finish(hash) })
      .to(dial.current, { value: 1, duration: DUR.fast, onUpdate: paint })
      // The new page enters while the panel leaves.
      .call(() => document.documentElement.removeAttribute("data-curtain"))
      .to(el, { yPercent: -100, duration: DUR.base });
  }, [finish, paint]);

  /** Navigate inside the app, unless a newer deployment is live: then load it for real. */
  const navigate = useCallback(
    async (href: string, update: Promise<boolean>) => {
      let timeout: number | undefined;
      const late = new Promise<boolean>((resolve) => {
        timeout = window.setTimeout(() => resolve(isStale()), VERSION_WAIT_MS);
      });
      const newer = await Promise.race([update, late]);
      window.clearTimeout(timeout);
      if (!mounted.current) return;
      if (newer) {
        window.clearTimeout(safety.current);
        window.location.assign(new URL(href, window.location.origin));
        return;
      }
      router.push(href, { scroll: false });
    },
    [router],
  );

  const jump = useCallback(
    (href: string) => {
      const target = new URL(href, window.location.origin);
      if (isStale()) {
        window.location.assign(target);
        return;
      }
      router.push(href);
      if (target.pathname === window.location.pathname) {
        const hash = target.hash.slice(1);
        if (hash) document.getElementById(hash)?.scrollIntoView({ block: "start" });
        focusPageContent(hash);
      }
    },
    [router],
  );

  /** The pressed cover becomes the case page's: one object, two places. */
  const travel = useCallback(
    async (href: string, cover: HTMLElement) => {
      const html = document.documentElement;
      let shown: HTMLElement | null = cover;
      cover.style.setProperty("view-transition-name", TRAVEL_NAME);
      html.setAttribute("data-curtain", "");
      const transition = document.startViewTransition(async () => {
        cover.style.removeProperty("view-transition-name");
        const rendered = new Promise<void>((resolve) => {
          arrive.current = resolve;
          window.setTimeout(resolve, TRAVEL_WAIT_MS);
        });
        await navigate(href, checkForUpdate());
        await rendered;
        arrive.current = null;
        scrollToDestination("");
        shown = arrivedCover();
        shown?.style.setProperty("view-transition-name", TRAVEL_NAME);
      });
      // The page's own entrance plays while the cover is still on its way.
      const release = () => html.removeAttribute("data-curtain");
      transition.ready.then(release, release);
      try {
        await transition.finished;
      } finally {
        shown?.style.removeProperty("view-transition-name");
        travelling.current = false;
        focusPageContent();
      }
    },
    [navigate],
  );

  const go = useCallback(
    (href: string, title: string, cover?: HTMLElement | null) => {
      const el = panel.current;
      const target = new URL(href, window.location.origin);
      if (pending.current || travelling.current) return;
      if (target.pathname === pathname || !el || prefersReducedMotion()) {
        jump(href);
        return;
      }
      if (canTravel(cover)) {
        travelling.current = true;
        void travel(href, cover);
        return;
      }
      // Ask the live site for its version while the panel comes up.
      const update = checkForUpdate();
      pending.current = href;
      raised.current = false;
      routeReady.current = false;
      lowering.current = false;
      setDestination((current) => ({ title, run: current.run + 1 }));
      document.documentElement.setAttribute("data-curtain", "");

      dial.current.value = 0;
      paint();

      scene.current?.kill();
      scene.current = gsap
        .timeline({
          defaults: { ease: EASE },
          onComplete: () => {
            raised.current = true;
            if (routeReady.current) {
              lower();
              return;
            }
            creep.current = gsap.to(dial.current, { value: DIAL_LATE, duration: DIAL_LATE_S, onUpdate: paint });
          },
        })
        .set(el, { visibility: "visible", pointerEvents: "auto", yPercent: 100 })
        .to(el, { yPercent: 0, duration: DUR.base }, 0)
        .to(dial.current, { value: DIAL_HOLD, duration: DUR.base + MIN_WAIT, onUpdate: paint }, 0)
        // Only once the panel covers the page, so the old page never swaps in view.
        .call(() => void navigate(href, update), [], DUR.base);

      window.clearTimeout(safety.current);
      safety.current = window.setTimeout(() => {
        routeReady.current = true;
        if (raised.current) lower();
        // A rise that never got its frames (a page in the background) jumps to its end,
        // which navigates and, through onComplete, lowers the curtain.
        else scene.current?.progress(1);
      }, SAFETY_MS);
    },
    [jump, lower, navigate, paint, pathname, travel],
  );

  // A route change finished rendering.
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (arrive.current) {
      arrive.current();
      return;
    }
    if (!pending.current) {
      focusPageContent(window.location.hash.slice(1));
      return;
    }
    routeReady.current = true;
    if (raised.current) lower();
  }, [pathname, lower]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      window.clearTimeout(safety.current);
      scene.current?.kill();
      creep.current?.kill();
      document.documentElement.removeAttribute("data-curtain");
    };
  }, []);

  const api = useMemo(() => ({ go, jump }), [go, jump]);
  const announcement = destination.title ? loadingLabel.replace("{page}", destination.title) : "";

  return (
    <CurtainContext.Provider value={api}>
      {children}
      <p role="status" className="sr-only">
        {announcement}
      </p>
      <div ref={panel} data-curtain-panel aria-hidden className={styles.panel}>
        {/* A new key per navigation replays the entrance of the title. */}
        <div key={destination.run} className="text-center">
          <p data-enter style={enterStep(2)} className={`type-display ${styles.title}`}>
            {destination.title}
          </p>
        </div>
        <div className={styles.dial}>
          {DOTS.map((dot) => (
            <i key={dot} style={{ "--i": dot } as CSSProperties} />
          ))}
          <Perilla className={styles.perilla} />
        </div>
      </div>
    </CurtainContext.Provider>
  );
}

type CurtainLinkProps = LinkProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { label: string; children: React.ReactNode };

/** A `next/link` that prefetches as usual but navigates behind the curtain, titled `label`. */
export function CurtainLink({ label, onClick, href, children, ...rest }: CurtainLinkProps) {
  const { go } = useCurtain();
  return (
    <Link
      href={href}
      {...rest}
      onClick={(event) => {
        onClick?.(event);
        if (!shouldHandleNavigation(event)) return;
        event.preventDefault();
        const target = new URL(event.currentTarget.href);
        go(`${target.pathname}${target.search}${target.hash}`, label, coverOf(event.currentTarget));
      }}
    >
      {children}
    </Link>
  );
}
