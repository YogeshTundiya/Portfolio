"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import styles from "./CustomCursor.module.css";

type CursorState = "default" | "button" | "interactive" | "view" | "hidden";

const TEXT_INPUT_SELECTOR =
  'input:not([type="submit"]):not([type="button"]):not([type="reset"]), textarea, select, [contenteditable="true"]';
const VIEW_SELECTOR = '[data-cursor="view"]';
const INTERACTIVE_SELECTOR =
  'a, button, summary, [role="button"], [data-cursor="magnetic"], [data-cursor="link"], [data-cursor="button"]';
const DARK_SECTION_SELECTOR = 'footer, [data-cursor-theme="dark"]';

const DEFAULT_SIZE = 28;
const LINK_SIZE = 38;
const VIEW_SIZE = 72;
const BUTTON_OUTER_PAD = 6; // 3px outer outline clearance on each side

function resolveButtonTarget(el: Element): HTMLElement | null {
  // 1. Explicit button attribute or element inside MagneticWrap
  const magneticWrap = el.closest('[data-cursor="magnetic"]');
  if (magneticWrap) {
    const child = magneticWrap.querySelector<HTMLElement>("a, button");
    if (child) {
      const r = child.getBoundingClientRect();
      if (r.width >= 20 && r.width <= 360 && r.height >= 20 && r.height <= 88) {
        return child;
      }
    }
  }

  const explicit = el.closest<HTMLElement>('[data-cursor="button"]');
  if (explicit) {
    const r = explicit.getBoundingClientRect();
    if (r.width >= 20 && r.width <= 360 && r.height >= 20 && r.height <= 88) {
      return explicit;
    }
  }

  // 2. Native <button> or [role="button"] (excluding wide accordion/table rows)
  const btn = el.closest<HTMLElement>('button, [role="button"]');
  if (btn) {
    const r = btn.getBoundingClientRect();
    if (r.width >= 24 && r.width <= 340 && r.height >= 24 && r.height <= 84) {
      return btn;
    }
    return null;
  }

  // 3. Anchor <a> styled visually as a boxed/filled button or pill
  const anchor = el.closest<HTMLElement>("a");
  if (anchor) {
    const r = anchor.getBoundingClientRect();
    if (r.width >= 40 && r.width <= 340 && r.height >= 28 && r.height <= 84) {
      const cs = window.getComputedStyle(anchor);
      const bg = cs.backgroundColor;
      const hasFill =
        bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent" && bg !== "";
      const hasFullBorder =
        parseFloat(cs.borderTopWidth) >= 1 &&
        parseFloat(cs.borderBottomWidth) >= 1 &&
        parseFloat(cs.borderLeftWidth) >= 1 &&
        parseFloat(cs.borderRightWidth) >= 1;
      if (hasFill || hasFullBorder) {
        return anchor;
      }
    }
  }

  return null;
}

export function CustomCursor() {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const resetStateRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!root || !ring || !dot || !label) return;

    const fineMq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    let teardownFn: (() => void) | null = null;

    const cleanup = () => {
      teardownFn?.();
      teardownFn = null;
      resetStateRef.current = null;
      document.documentElement.classList.remove("has-custom-cursor");
    };

    const mount = () => {
      cleanup();
      if (!fineMq.matches || reducedMq.matches) {
        root.style.display = "none";
        return;
      }

      root.style.display = "block";
      document.documentElement.classList.add("has-custom-cursor");

      let px = window.innerWidth / 2;
      let py = window.innerHeight / 2;
      let rx = px;
      let ry = py;
      let rvx = 0;
      let rvy = 0;
      let dx = px;
      let dy = py;

      let rw = DEFAULT_SIZE;
      let rh = DEFAULT_SIZE;
      let rr = DEFAULT_SIZE / 2;

      let entered = false;
      let pressed = false;
      let sleeping = true;
      let lastMove = performance.now();
      let state: CursorState = "default";
      let onDark = false;
      let targetEl: Element | null = null;
      let lockedButtonEl: HTMLElement | null = null;
      let lockedButtonRadius = 0;
      let dirtyResolve = true;
      let rafId = 0;
      let lastFrame = performance.now();

      const wake = () => {
        if (sleeping) {
          sleeping = false;
          lastFrame = performance.now();
        }
      };

      const clearLock = () => {
        lockedButtonEl = null;
        lockedButtonRadius = 0;
      };

      const resolveHover = () => {
        dirtyResolve = false;
        const el = targetEl;
        if (!el || !el.isConnected) {
          clearLock();
          state = "default";
          root.dataset.state = "default";
          return;
        }

        const isDark = el.closest(DARK_SECTION_SELECTOR) !== null;
        if (isDark !== onDark) {
          onDark = isDark;
          root.dataset.dark = isDark ? "true" : "false";
        }

        if (el.closest(TEXT_INPUT_SELECTOR)) {
          clearLock();
          state = "hidden";
          root.dataset.state = "hidden";
          return;
        }

        const viewMatch = el.closest(VIEW_SELECTOR);
        if (viewMatch) {
          clearLock();
          state = "view";
          const customLabel = viewMatch.getAttribute("data-cursor-label");
          label.textContent = customLabel || "VIEW";
          root.dataset.state = "view";
          return;
        }

        const btnTarget = resolveButtonTarget(el);
        if (btnTarget) {
          if (lockedButtonEl !== btnTarget) {
            lockedButtonEl = btnTarget;
            const cs = window.getComputedStyle(btnTarget);
            const parsedRadius = parseFloat(cs.borderTopLeftRadius) || 0;
            lockedButtonRadius = parsedRadius;
          }
          state = "button";
          root.dataset.state = "button";
          return;
        }

        clearLock();

        if (el.closest(INTERACTIVE_SELECTOR)) {
          state = "interactive";
          root.dataset.state = "interactive";
          return;
        }

        state = "default";
        root.dataset.state = "default";
      };

      const step = (now: number) => {
        rafId = window.requestAnimationFrame(step);
        if (!entered || sleeping) {
          lastFrame = now;
          return;
        }

        const dt = Math.min(0.032, Math.max(0.004, (now - lastFrame) / 1000));
        lastFrame = now;

        if (dirtyResolve) resolveHover();

        // Center dot always tracks the live pointer immediately
        const dotLerp = 1 - Math.exp(-38 * dt);
        dx += (px - dx) * dotLerp;
        dy += (py - dy) * dotLerp;

        // Determine target ring center, width, height, and corner radius
        let tx = px;
        let ty = py;
        let tw = DEFAULT_SIZE;
        let th = DEFAULT_SIZE;
        let tr = DEFAULT_SIZE / 2;

        if (state === "button" && lockedButtonEl) {
          if (!lockedButtonEl.isConnected) {
            clearLock();
            state = "default";
            root.dataset.state = "default";
          } else {
            const rect = lockedButtonEl.getBoundingClientRect();
            tx = rect.left + rect.width / 2;
            ty = rect.top + rect.height / 2;
            tw = rect.width + BUTTON_OUTER_PAD;
            th = rect.height + BUTTON_OUTER_PAD;
            tr =
              lockedButtonRadius > 0
                ? Math.min(
                    Math.min(tw, th) / 2,
                    lockedButtonRadius + BUTTON_OUTER_PAD / 2
                  )
                : 0;
          }
        } else if (state === "interactive") {
          tw = LINK_SIZE;
          th = LINK_SIZE;
          tr = LINK_SIZE / 2;
        } else if (state === "view") {
          tw = VIEW_SIZE;
          th = VIEW_SIZE;
          tr = VIEW_SIZE / 2;
        }

        // Critically-damped spring for ring position (smooth snap-in & smooth release back to cursor)
        const k = state === "view" ? 310 : state === "button" ? 460 : 440;
        const d = state === "view" ? 26 : state === "button" ? 38 : 34;
        rvx += ((tx - rx) * k - rvx * d) * dt;
        rvy += ((ty - ry) * k - rvy * d) * dt;
        rx += rvx * dt;
        ry += rvy * dt;

        // Smooth exponential morph for width, height, and border-radius
        const morphLerp = 1 - Math.exp(-20 * dt);
        rw += (tw - rw) * morphLerp;
        rh += (th - rh) * morphLerp;
        rr += (tr - rr) * morphLerp;

        const pressScale =
          pressed && state !== "button" ? 0.88 : pressed ? 0.97 : 1;

        ring.style.width = `${rw.toFixed(2)}px`;
        ring.style.height = `${rh.toFixed(2)}px`;
        ring.style.borderRadius = `${Math.max(0, rr).toFixed(2)}px`;
        ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(
          2
        )}px, 0) translate(-50%, -50%) scale(${pressScale})`;

        dot.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(
          2
        )}px, 0) translate(-50%, -50%)`;

        const residual =
          Math.hypot(tx - rx, ty - ry) +
          Math.hypot(rvx, rvy) * 0.02 +
          Math.hypot(px - dx, py - dy) +
          Math.abs(tw - rw) +
          Math.abs(th - rh) +
          Math.abs(tr - rr);

        if (
          residual < 0.08 &&
          now - lastMove > 480 &&
          !pressed &&
          state !== "button"
        ) {
          sleeping = true;
        }
      };

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        px = e.clientX;
        py = e.clientY;
        targetEl = e.target as Element | null;
        dirtyResolve = true;
        lastMove = performance.now();

        if (!entered) {
          entered = true;
          rx = px;
          ry = py;
          dx = px;
          dy = py;
          rw = DEFAULT_SIZE;
          rh = DEFAULT_SIZE;
          rr = DEFAULT_SIZE / 2;
          root.dataset.visible = "true";
        }
        wake();
      };

      const onPointerDown = () => {
        pressed = true;
        root.dataset.pressed = "true";
        wake();
      };

      const onPointerUp = (e: PointerEvent) => {
        pressed = false;
        root.dataset.pressed = "false";
        targetEl = e.target as Element | null;
        dirtyResolve = true;
        wake();
      };

      const onScroll = () => {
        if (!entered) return;
        targetEl = document.elementFromPoint(px, py);
        dirtyResolve = true;
        wake();
      };

      const onMouseOut = (e: MouseEvent) => {
        if (!e.relatedTarget) {
          clearLock();
          targetEl = null;
          state = "default";
          root.dataset.state = "default";
          root.dataset.visible = "false";
          wake();
        }
      };

      const onMouseOver = () => {
        if (entered) {
          root.dataset.visible = "true";
          wake();
        }
      };

      root.dataset.state = "default";
      root.dataset.visible = "false";
      root.dataset.dark = "false";

      resetStateRef.current = () => {
        clearLock();
        state = "default";
        pressed = false;
        targetEl = document.elementFromPoint(px, py);
        dirtyResolve = true;
        root.dataset.state = "default";
        root.dataset.pressed = "false";
        wake();
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      window.addEventListener("pointerup", onPointerUp, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      document.addEventListener("mouseout", onMouseOut);
      document.addEventListener("mouseover", onMouseOver);

      rafId = window.requestAnimationFrame(step);

      teardownFn = () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("scroll", onScroll);
        document.removeEventListener("mouseout", onMouseOut);
        document.removeEventListener("mouseover", onMouseOver);
      };
    };

    mount();
    fineMq.addEventListener("change", mount);
    reducedMq.addEventListener("change", mount);

    return () => {
      fineMq.removeEventListener("change", mount);
      reducedMq.removeEventListener("change", mount);
      cleanup();
    };
  }, []);

  useEffect(() => {
    resetStateRef.current?.();
  }, [pathname]);

  return (
    <div className={styles.cursorRoot} ref={rootRef} aria-hidden="true">
      <div className={styles.cursorRing} ref={ringRef}>
        <span className={styles.viewContent}>
          <span ref={labelRef}>VIEW</span>
          <ArrowUpRight size={13} strokeWidth={2.2} />
        </span>
      </div>
      <div className={styles.cursorDot} ref={dotRef} />
    </div>
  );
}
