"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import styles from "./CustomCursor.module.css";

type Mode = "default" | "frame" | "caret" | "view" | "hidden";
type Tone = "dark" | "light";

const NATIVE_SELECTOR =
  'input:not([type="submit"]):not([type="button"]):not([type="reset"]), textarea, select, option, [contenteditable="true"], [data-cursor="native"]';
const VIEW_SELECTOR = '[data-cursor="view"], [data-cursor="drag"]';
const INTERACTIVE_SELECTOR =
  '[data-cursor="link"], [data-cursor="cta"], button, summary, .nav-toggle, a';
const DARK_SURFACE_SELECTOR = 'footer, [data-cursor-surface="dark"]';

const RING = 30;
const DISC = 66;

interface CaretPositionLike {
  offsetNode: Node;
  offset: number;
}

interface CaretMetrics {
  width: number;
  height: number;
  centerY: number;
}

type CaretDoc = Document & {
  caretPositionFromPoint?: (x: number, y: number) => CaretPositionLike | null;
  caretRangeFromPoint?: (x: number, y: number) => Range | null;
};

const selectableCache = new WeakMap<Element, boolean>();

function isSelectable(el: Element): boolean {
  const cached = selectableCache.get(el);
  if (cached !== undefined) return cached;
  const value = window.getComputedStyle(el).userSelect !== "none";
  selectableCache.set(el, value);
  return value;
}

/**
 * Measures the exact visual glyph height, stroke weight, and vertical center
 * of the text character under (x, y) across all sizes (10px micro-copy -> 160px display).
 */
function hitTextCaret(
  x: number,
  y: number,
  range: Range
): CaretMetrics | null {
  const doc = document as CaretDoc;
  let node: Node | null = null;
  let offset = 0;

  if (typeof doc.caretPositionFromPoint === "function") {
    const pos = doc.caretPositionFromPoint(x, y);
    if (pos) {
      node = pos.offsetNode;
      offset = pos.offset;
    }
  } else if (typeof doc.caretRangeFromPoint === "function") {
    const r = doc.caretRangeFromPoint(x, y);
    if (r) {
      node = r.startContainer;
      offset = r.startOffset;
    }
  }

  if (!node || node.nodeType !== Node.TEXT_NODE) return null;
  const text = node.textContent ?? "";
  if (!text.trim()) return null;

  const parent = node.parentElement;
  if (!parent || !isSelectable(parent)) return null;

  let matchedRect: DOMRect | null = null;
  let matchedChar = "";

  for (const o of [offset, offset - 1]) {
    if (o < 0 || o >= text.length) continue;
    range.setStart(node, o);
    range.setEnd(node, o + 1);
    const rects = range.getClientRects();
    for (let i = 0; i < rects.length; i++) {
      const r = rects[i];
      if (r.width <= 0 || r.height <= 0) continue;
      // Scale hit tolerance with glyph size so gaps between large display letters stay smooth
      const tolX = Math.max(4, r.height * 0.22);
      const tolY = Math.max(2, r.height * 0.08);
      if (
        x >= r.left - tolX &&
        x <= r.right + tolX &&
        y >= r.top - tolY &&
        y <= r.bottom + tolY
      ) {
        matchedRect = r;
        matchedChar = text[o] ?? "";
        break;
      }
    }
    if (matchedRect) break;
  }

  if (!matchedRect) return null;

  const cs = window.getComputedStyle(parent);
  const fontSize = parseFloat(cs.fontSize) || matchedRect.height * 0.75;
  const isUpper =
    cs.textTransform === "uppercase" ||
    (fontSize >= 24 && /^[A-Z0-9.!?:;'"-]$/.test(matchedChar));

  // Uppercase text sits between cap-top and baseline (no descender space below baseline);
  // mixed-case text spans ascenders through descenders.
  const height = isUpper
    ? Math.min(220, Math.max(10, fontSize * 0.8))
    : Math.min(220, Math.max(12, fontSize * 1.04));

  // In OpenType metrics (Inter / Manrope / Syne), unused descender space occupies the bottom
  // ~20% of the Range inline box on uppercase lines, shifting visual cap center slightly above 50%.
  const centerY = isUpper
    ? matchedRect.top + matchedRect.height * 0.455
    : matchedRect.top + matchedRect.height * 0.505;

  const width = Math.min(4, Math.max(1.9, fontSize * 0.026));

  return { width, height, centerY };
}

function hasVisibleEdge(
  widthProp: string,
  styleProp: string,
  colorProp: string
): boolean {
  return (
    parseFloat(widthProp) > 0 &&
    styleProp !== "none" &&
    !/rgba\([^)]*,\s*0\)$/.test(colorProp)
  );
}

function hasVisibleBox(style: CSSStyleDeclaration): boolean {
  const bg = style.backgroundColor;
  const hasBg =
    bg !== "transparent" && !/rgba\(\s*0,\s*0,\s*0,\s*0\s*\)/.test(bg);
  if (hasBg) return true;

  return (
    hasVisibleEdge(
      style.borderTopWidth,
      style.borderTopStyle,
      style.borderTopColor
    ) ||
    hasVisibleEdge(
      style.borderBottomWidth,
      style.borderBottomStyle,
      style.borderBottomColor
    ) ||
    hasVisibleEdge(
      style.borderLeftWidth,
      style.borderLeftStyle,
      style.borderLeftColor
    ) ||
    hasVisibleEdge(
      style.borderRightWidth,
      style.borderRightStyle,
      style.borderRightColor
    )
  );
}

export function CustomCursor() {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const shapeRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const iconGlideRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);
  const resetRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    registerGsapPlugins();

    const root = rootRef.current;
    const shape = shapeRef.current;
    const icon = iconRef.current;
    const iconGlide = iconGlideRef.current;
    const dot = dotRef.current;
    const ripple = rippleRef.current;
    if (!root || !shape || !icon || !iconGlide || !dot || !ripple) return;

    const finePointerMq = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    );
    const reducedMotionMq = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let cleanup: (() => void) | null = null;

    const teardown = () => {
      cleanup?.();
      cleanup = null;
      resetRef.current = null;
      document.documentElement.classList.remove(
        "has-orbital-cursor",
        "orbital-cursor-selecting"
      );
    };

    const setup = () => {
      teardown();
      if (!finePointerMq.matches || reducedMotionMq.matches) {
        root.style.display = "none";
        return;
      }

      root.style.display = "block";
      document.documentElement.classList.add("has-orbital-cursor");
      gsap.set(root, { opacity: 0 });
      gsap.set(ripple, { xPercent: -50, yPercent: -50 });

      const glyphRange = document.createRange();

      let pointerX = window.innerWidth / 2;
      let pointerY = window.innerHeight / 2;
      let hoverEl: Element | null = null;
      let needsResolve = true;
      let lastMoveAt = performance.now();

      let mode: Mode = "default";
      let tone: Tone = "dark";
      let onDark = false;

      // Frame target
      let frameMeasureEl: HTMLElement | null = null;
      let frameBoxed = false;
      let frameRadius = 0;

      // Caret target
      let caretW = 2;
      let caretH = 18;
      let caretLineY = pointerY;

      const s = {
        x: pointerX,
        y: pointerY,
        vx: 0,
        vy: 0,
        w: RING,
        h: RING,
        vw: 0,
        vh: 0,
        r: RING / 2,
        press: 1,
        vPress: 0,
        opacity: 1,
      };
      const g = {
        x: pointerX,
        y: pointerY,
        w: RING,
        h: RING,
        r: RING / 2,
        press: 1,
        opacity: 1,
      };
      const d = { x: pointerX, y: pointerY, vx: 0, vy: 0, scale: 1, opacity: 1 };

      let hasEntered = false;
      let tabVisible = true;
      let pointerDown = false;
      let sleeping = false;
      let settledFor = 0;
      let idleFlag = false;
      let openBoxFlag = false;

      const wake = () => {
        sleeping = false;
        settledFor = 0;
      };

      const setIdle = (idle: boolean) => {
        if (idle === idleFlag) return;
        idleFlag = idle;
        shape.dataset.idle = idle ? "true" : "false";
      };

      const setOpenBox = (isOpen: boolean) => {
        if (isOpen === openBoxFlag) return;
        openBoxFlag = isOpen;
        shape.dataset.openbox = isOpen ? "true" : "false";
      };

      const setMode = (next: Mode, nextTone: Tone = "dark") => {
        if (next === mode && nextTone === tone) return;
        const prev = mode;
        mode = next;
        tone = nextTone;
        shape.dataset.mode = next;
        shape.dataset.tone = nextTone;
        icon.dataset.tone = nextTone;

        if (next === "view") {
          gsap.to(icon, { opacity: 1, duration: 0.2, overwrite: "auto" });
          gsap.fromTo(
            iconGlide,
            { x: -10, y: 10, scale: 0.6, opacity: 0, rotate: -20 },
            {
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              rotate: 0,
              duration: 0.45,
              ease: "expo.out",
              overwrite: "auto",
            }
          );
        } else if (prev === "view") {
          gsap.to(iconGlide, {
            x: 8,
            y: -8,
            opacity: 0,
            duration: 0.18,
            ease: "power2.in",
            overwrite: "auto",
          });
          gsap.to(icon, { opacity: 0, duration: 0.18, overwrite: "auto" });
        }
      };

      const resolve = () => {
        needsResolve = false;
        const el = hoverEl;

        if (!el) {
          frameMeasureEl = null;
          setOpenBox(false);
          setMode("default");
          return;
        }

        if (el.closest(NATIVE_SELECTOR)) {
          frameMeasureEl = null;
          setOpenBox(false);
          setMode("hidden");
          return;
        }

        const dark = el.closest(DARK_SURFACE_SELECTOR) !== null;
        if (dark !== onDark) {
          onDark = dark;
          root.dataset.dark = dark ? "true" : "false";
        }

        // 1. Images / projects -> disc with arrow
        const viewEl = el.closest(VIEW_SELECTOR) as HTMLElement | null;
        if (viewEl) {
          frameMeasureEl = null;
          setOpenBox(false);
          const attr = viewEl.getAttribute("data-cursor-tone");
          const t: Tone =
            attr === "light" || attr === "dark"
              ? attr
              : dark
                ? "light"
                : "dark";
          setMode("view", t);
          return;
        }

        // 2. Buttons, links, nav items, skill pills, and accordion boxes -> exact frame
        const inter = el.closest(INTERACTIVE_SELECTOR) as HTMLElement | null;
        if (inter) {
          // For expandable accordion buttons (aria-expanded), measure the full item box
          // (closed row when closed; full open box when expanded so the frame never cuts through the open card!)
          const isAccordionBtn =
            inter.hasAttribute("aria-expanded") &&
            !inter.classList.contains("nav-toggle");
          const isExpanded =
            isAccordionBtn && inter.getAttribute("aria-expanded") === "true";
          const targetBox =
            isAccordionBtn && inter.parentElement ? inter.parentElement : inter;

          const rect = targetBox.getBoundingClientRect();
          const maxAllowedH = isAccordionBtn ? 560 : 260;

          if (
            rect.width > 4 &&
            rect.height > 4 &&
            rect.width < window.innerWidth * 0.97 &&
            rect.height < maxAllowedH
          ) {
            if (targetBox !== frameMeasureEl) {
              frameMeasureEl = targetBox;
              const style = window.getComputedStyle(targetBox);
              frameBoxed = isAccordionBtn || hasVisibleBox(style);
              frameRadius = parseFloat(style.borderTopLeftRadius) || 0;
            }
            setOpenBox(isExpanded || rect.width * rect.height > 65000);
            setMode("frame");
            return;
          }
        }
        frameMeasureEl = null;
        setOpenBox(false);

        // 3. Plain text -> adaptive caret pip |
        const caret = hitTextCaret(pointerX, pointerY, glyphRange);
        if (caret) {
          caretW = caret.width;
          caretH = caret.height;
          caretLineY = caret.centerY;
          setMode("caret");
          return;
        }

        setMode("default");
      };

      const computeGoal = () => {
        switch (mode) {
          case "frame": {
            if (!frameMeasureEl || !frameMeasureEl.isConnected) {
              needsResolve = true;
              break;
            }
            const r = frameMeasureEl.getBoundingClientRect();
            const padX = frameBoxed ? 0 : 7;
            const padY = frameBoxed ? 0 : 4;
            const w = r.width + padX * 2;
            const h = r.height + padY * 2;
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            g.w = w;
            g.h = h;
            g.r = Math.min(Math.min(w, h) / 2, frameRadius);
            g.x = frameBoxed ? cx : cx + (pointerX - cx) * 0.04;
            g.y = frameBoxed ? cy : cy + (pointerY - cy) * 0.06;
            g.press = pointerDown ? 0.97 : 1;
            g.opacity = 1;
            break;
          }
          case "caret":
            g.w = caretW;
            g.h = caretH;
            g.r = caretW * 0.5;
            g.x = pointerX;
            g.y = caretLineY;
            g.press = 1;
            g.opacity = 1;
            break;
          case "view":
            g.w = DISC;
            g.h = DISC;
            g.r = DISC / 2;
            g.x = pointerX;
            g.y = pointerY;
            g.press = pointerDown ? 0.88 : 1;
            g.opacity = 1;
            break;
          case "hidden":
            g.w = 10;
            g.h = 10;
            g.r = 5;
            g.x = pointerX;
            g.y = pointerY;
            g.press = 1;
            g.opacity = 0;
            break;
          default:
            g.w = RING;
            g.h = RING;
            g.r = RING / 2;
            g.x = pointerX;
            g.y = pointerY;
            g.press = pointerDown ? 0.78 : 1;
            g.opacity = 1;
        }
      };

      const snap = (x: number, y: number) => {
        pointerX = x;
        pointerY = y;
        s.x = x;
        s.y = y;
        s.vx = 0;
        s.vy = 0;
        d.x = x;
        d.y = y;
        d.vx = 0;
        d.vy = 0;
      };

      const onPointerMove = (e: PointerEvent) => {
        wake();
        pointerX = e.clientX;
        pointerY = e.clientY;
        hoverEl = e.target as Element | null;
        needsResolve = true;
        lastMoveAt = performance.now();
        setIdle(false);

        if (!hasEntered) {
          hasEntered = true;
          snap(e.clientX, e.clientY);
          gsap.to(root, { opacity: 1, duration: 0.25, ease: "power2.out" });
        }
      };

      const onPointerDown = (e: PointerEvent) => {
        wake();
        pointerDown = true;
        s.vPress -= 4;
        if (mode === "default" || mode === "view") {
          gsap.killTweensOf(ripple);
          gsap.fromTo(
            ripple,
            { x: e.clientX, y: e.clientY, scale: 0.5, opacity: 0.7 },
            { scale: 2, opacity: 0, duration: 0.55, ease: "expo.out" }
          );
        }
      };

      const onPointerUp = (e: PointerEvent) => {
        wake();
        pointerDown = false;
        s.vPress += 3;
        hoverEl = e.target as Element | null;
        // Re-evaluate after click so opening/closing an accordion immediately updates the frame!
        window.requestAnimationFrame(() => {
          wake();
          frameMeasureEl = null;
          needsResolve = true;
        });
      };

      const onScroll = () => {
        wake();
        if (!hasEntered) return;
        hoverEl = document.elementFromPoint(pointerX, pointerY);
        needsResolve = true;
      };

      const onMouseOut = (e: MouseEvent) => {
        if (!e.relatedTarget) {
          gsap.to(root, { opacity: 0, duration: 0.2, overwrite: "auto" });
        }
      };

      const onMouseOver = () => {
        if (!hasEntered) return;
        wake();
        gsap.to(root, { opacity: 1, duration: 0.2, overwrite: "auto" });
      };

      const onVisibility = () => {
        tabVisible = document.visibilityState === "visible";
        if (tabVisible) wake();
      };

      let rafId = 0;
      let lastNow = performance.now();
      let lw = -1;
      let lh = -1;
      let lr = -1;

      const tick = (now: number) => {
        rafId = requestAnimationFrame(tick);
        if (!tabVisible || !hasEntered || sleeping) {
          lastNow = now;
          return;
        }

        const dt = Math.min(0.032, Math.max(0.001, (now - lastNow) / 1000));
        lastNow = now;

        if (needsResolve) resolve();
        computeGoal();

        let posK = 360;
        let posD = 26;
        if (mode === "frame") {
          posK = 740;
          posD = 48;
        } else if (mode === "caret") {
          posK = 1350;
          posD = 70;
        } else if (mode === "view") {
          posK = 340;
          posD = 25;
        }

        const sub = dt / 2;
        for (let i = 0; i < 2; i++) {
          s.vx += ((g.x - s.x) * posK - s.vx * posD) * sub;
          s.vy += ((g.y - s.y) * posK - s.vy * posD) * sub;
          s.x += s.vx * sub;
          s.y += s.vy * sub;

          s.vw += ((g.w - s.w) * 460 - s.vw * 34) * sub;
          s.vh += ((g.h - s.h) * 460 - s.vh * 34) * sub;
          s.w = Math.max(1.5, s.w + s.vw * sub);
          s.h = Math.max(1.5, s.h + s.vh * sub);

          s.vPress += ((g.press - s.press) * 480 - s.vPress * 24) * sub;
          s.press = Math.max(0.6, s.press + s.vPress * sub);

          d.vx += ((pointerX - d.x) * 1700 - d.vx * 66) * sub;
          d.vy += ((pointerY - d.y) * 1700 - d.vy * 66) * sub;
          d.x += d.vx * sub;
          d.y += d.vy * sub;
        }

        const ease = 1 - Math.exp(-20 * dt);
        s.r += (g.r - s.r) * ease;
        s.opacity += (g.opacity - s.opacity) * ease;

        const dotTarget = mode === "default" ? 1 : 0;
        d.opacity += (dotTarget - d.opacity) * ease;
        d.scale +=
          ((mode === "default" ? (pointerDown ? 1.4 : 1) : 0.3) - d.scale) *
          ease;

        const speed = Math.hypot(s.vx, s.vy);
        const stretch =
          mode === "default" ? Math.min(0.22, speed * 0.00022) : 0;
        const angle =
          stretch > 0.004 ? (Math.atan2(s.vy, s.vx) * 180) / Math.PI : 0;
        const sx = (1 + stretch) * s.press;
        const sy = (1 - stretch * 0.55) * s.press;

        if (Math.abs(s.w - lw) > 0.04) {
          lw = s.w;
          shape.style.width = `${s.w.toFixed(2)}px`;
        }
        if (Math.abs(s.h - lh) > 0.04) {
          lh = s.h;
          shape.style.height = `${s.h.toFixed(2)}px`;
        }
        if (Math.abs(s.r - lr) > 0.05) {
          lr = s.r;
          shape.style.borderRadius = `${s.r.toFixed(2)}px`;
        }
        shape.style.opacity = s.opacity.toFixed(3);
        shape.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;

        dot.style.opacity = d.opacity.toFixed(3);
        dot.style.transform = `translate3d(${d.x.toFixed(2)}px, ${d.y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${d.scale.toFixed(3)})`;

        if (mode === "view" || parseFloat(icon.style.opacity || "0") > 0.01) {
          const px = Math.max(-5, Math.min(5, s.vx * 0.006));
          const py = Math.max(-5, Math.min(5, s.vy * 0.006));
          icon.style.transform = `translate3d(${(s.x + px).toFixed(2)}px, ${(s.y + py).toFixed(2)}px, 0) translate(-50%, -50%) scale(${s.press.toFixed(3)})`;
        }

        if (mode === "caret" && now - lastMoveAt > 450) {
          setIdle(true);
        }

        const settled =
          speed < 0.2 &&
          Math.abs(g.w - s.w) + Math.abs(g.h - s.h) < 0.06 &&
          Math.abs(g.press - s.press) < 0.003 &&
          Math.abs(s.vw) + Math.abs(s.vh) < 0.2 &&
          Math.hypot(d.vx, d.vy) < 0.2;

        // Keep running briefly after clicks so accordion height animations track smoothly
        if (settled && now - lastMoveAt > 650) {
          settledFor += dt;
          if (settledFor > 0.45) sleeping = true;
        } else {
          settledFor = 0;
        }
      };

      rafId = requestAnimationFrame(tick);

      resetRef.current = () => {
        wake();
        frameMeasureEl = null;
        pointerDown = false;
        hoverEl = null;
        needsResolve = true;
        setOpenBox(false);
        setMode("default");
      };

      shape.dataset.mode = "default";
      shape.dataset.tone = "dark";
      shape.dataset.idle = "false";
      shape.dataset.openbox = "false";
      root.dataset.dark = "false";

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      window.addEventListener("pointerup", onPointerUp, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      document.addEventListener("mouseout", onMouseOut);
      document.addEventListener("mouseover", onMouseOver);
      document.addEventListener("visibilitychange", onVisibility);

      cleanup = () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("mouseout", onMouseOut);
        document.removeEventListener("mouseover", onMouseOver);
        document.removeEventListener("visibilitychange", onVisibility);
        gsap.killTweensOf([root, icon, iconGlide, ripple]);
        glyphRange.detach();
      };
    };

    setup();
    finePointerMq.addEventListener("change", setup);
    reducedMotionMq.addEventListener("change", setup);

    return () => {
      finePointerMq.removeEventListener("change", setup);
      reducedMotionMq.removeEventListener("change", setup);
      teardown();
    };
  }, []);

  useEffect(() => {
    resetRef.current?.();
  }, [pathname]);

  return (
    <div className={styles.root} ref={rootRef} aria-hidden="true">
      <div className={styles.ripple} ref={rippleRef} />
      <div className={styles.shape} ref={shapeRef} />
      <div className={styles.icon} ref={iconRef}>
        <span className={styles.iconGlide} ref={iconGlideRef}>
          <ArrowUpRight size={22} strokeWidth={1.8} />
        </span>
      </div>
      <div className={styles.dot} ref={dotRef} />
    </div>
  );
}
