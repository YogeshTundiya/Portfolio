"use client";

import { useEffect, useRef, useState } from "react";
import {
  gsap,
  registerGsapPlugins,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import styles from "./Preloader.module.css";

declare global {
  interface Window {
    __yogeshPortfolioReady?: boolean;
  }
}

// Module-scoped flag skips re-running on client-side SPA back-navigation (/writing -> /)
// while still playing cleanly on every fresh visit or browser refresh.
let playedInSpaLifecycle = false;

const REST_OF_NAME = "OGESH TUNDIYA";

interface AtmosNode {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  px: number;
  py: number;
  energy: number;
}

export function Preloader() {
  const [unmounted, setUnmounted] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const veilTopRef = useRef<HTMLDivElement>(null);
  const veilBottomRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const horizonLineRef = useRef<HTMLDivElement>(null);
  const identityWrapRef = useRef<HTMLDivElement>(null);
  const yCharRef = useRef<HTMLSpanElement>(null);
  const dotCharRef = useRef<HTMLSpanElement>(null);
  const middleClipRef = useRef<HTMLSpanElement>(null);
  const middleInnerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    registerGsapPlugins();

    const announceReady = () => {
      if (window.__yogeshPortfolioReady) return;
      window.__yogeshPortfolioReady = true;
      document.body.classList.remove("preloader-lock");
      window.dispatchEvent(new CustomEvent("portfolio:ready"));
    };

    if (prefersReducedMotion() || playedInSpaLifecycle) {
      playedInSpaLifecycle = true;
      announceReady();
      setUnmounted(true);
      return;
    }

    document.body.classList.add("preloader-lock");

    let cancelled = false;
    let rafId = 0;
    let canvasInteractive = false;

    // Lightweight atmospheric cursor-reactive canvas (activates in Scene Beat 3)
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true }) ?? null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let nodes: AtmosNode[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      sx: -9999,
      sy: -9999,
      active: false,
    };

    const setupAtmosCanvas = () => {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spacing = width <= 768 ? 175 : 145;
      const cols = Math.max(4, Math.ceil(width / spacing));
      const rows = Math.max(3, Math.ceil(height / spacing));
      const cw = width / cols;
      const ch = height / rows;

      let seed = 29;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      const next: AtmosNode[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const hx = (c + 0.5) * cw + (rand() - 0.5) * cw * 0.55;
          const hy = (r + 0.5) * ch + (rand() - 0.5) * ch * 0.55;
          next.push({
            hx,
            hy,
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            px: rand() * Math.PI * 2,
            py: rand() * Math.PI * 2,
            energy: 0,
          });
        }
      }
      nodes = next;
    };

    setupAtmosCanvas();

    let lastFrame = performance.now();
    const renderAtmos = (now: number) => {
      if (cancelled) return;
      rafId = window.requestAnimationFrame(renderAtmos);
      if (!canvasInteractive || !ctx) {
        lastFrame = now;
        return;
      }

      const dt = Math.min(0.033, Math.max(0.008, (now - lastFrame) / 1000));
      lastFrame = now;
      const t = now * 0.001;

      if (pointer.active) {
        const lerp = 1 - Math.exp(-14 * dt);
        pointer.sx += (pointer.x - pointer.sx) * lerp;
        pointer.sy += (pointer.y - pointer.sy) * lerp;
      }

      ctx.clearRect(0, 0, width, height);

      const radius = 195;
      const radiusSq = radius * radius;
      const linkDist = 165;
      const linkSq = linkDist * linkDist;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const tx = n.hx + Math.sin(t * 0.32 + n.px) * 7;
        const ty = n.hy + Math.cos(t * 0.28 + n.py) * 7;
        let ax = (tx - n.x) * 12;
        let ay = (ty - n.y) * 12;
        let targetE = 0;

        if (pointer.active) {
          const dx = n.x - pointer.sx;
          const dy = n.y - pointer.sy;
          const dSq = dx * dx + dy * dy;
          if (dSq < radiusSq && dSq > 1) {
            const dist = Math.sqrt(dSq);
            const falloff = Math.pow(1 - dist / radius, 2);
            ax += (dx / dist) * falloff * 420;
            ay += (dy / dist) * falloff * 420;
            targetE = falloff;
          }
        }

        n.vx = (n.vx + ax * dt) * Math.exp(-5.5 * dt);
        n.vy = (n.vy + ay * dt) * Math.exp(-5.5 * dt);
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        n.energy += (targetE - n.energy) * (1 - Math.exp(-8 * dt));
      }

      ctx.lineWidth = 0.65;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq >= linkSq) continue;

          const ratio = 1 - Math.sqrt(dSq) / linkDist;
          const e = Math.max(a.energy, b.energy);
          const alpha = ratio * 0.036 + ratio * e * 0.16;
          if (alpha < 0.01) continue;

          ctx.strokeStyle =
            e > 0.15
              ? `rgba(250, 95, 5, ${alpha.toFixed(3)})`
              : `rgba(14, 15, 18, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const r = 1 + n.energy * 0.75;
        ctx.fillStyle =
          n.energy > 0.16
            ? `rgba(250, 95, 5, ${(0.15 + n.energy * 0.34).toFixed(3)})`
            : "rgba(14, 15, 18, 0.095)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (!pointer.active) {
        pointer.sx = e.clientX;
        pointer.sy = e.clientY;
        pointer.active = true;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", setupAtmosCanvas);
    rafId = window.requestAnimationFrame(renderAtmos);

    // =========================================================================
    // REAL ASSET READINESS PROMISES (drives actual duration — no fixed timer)
    // =========================================================================
    let loadedCount = 0;
    const totalAssets = 3;
    let monogramRevealed = false;

    const bumpLineWithAssetProgress = () => {
      loadedCount = Math.min(totalAssets, loadedCount + 1);
      // While waiting on slower networks after Beat 2 starts, the fine line subtly breathes
      // proportionally to real asset completion without ever looking like a progress bar
      if (monogramRevealed && horizonLineRef.current && loadedCount < totalAssets) {
        const microScale = 0.09 + (loadedCount / totalAssets) * 0.05;
        gsap.to(horizonLineRef.current, {
          scaleX: microScale,
          duration: 0.4,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    const fontsPromise =
      document.fonts && document.fonts.ready
        ? document.fonts.ready.then(() => {
            bumpLineWithAssetProgress();
          })
        : Promise.resolve().then(bumpLineWithAssetProgress);

    const portraitPromise = new Promise<void>((resolve) => {
      const img = new window.Image();
      img.src = "/assets/My.png";
      const finish = () => {
        bumpLineWithAssetProgress();
        resolve();
      };
      if (img.complete) {
        if (typeof img.decode === "function") {
          img.decode().then(finish).catch(finish);
        } else {
          finish();
        }
      } else {
        img.onload = () => {
          if (typeof img.decode === "function") {
            img.decode().then(finish).catch(finish);
          } else {
            finish();
          }
        };
        img.onerror = finish;
      }
    });

    const domPromise = new Promise<void>((resolve) => {
      if (document.readyState === "complete") {
        bumpLineWithAssetProgress();
        resolve();
      } else {
        window.addEventListener(
          "load",
          () => {
            bumpLineWithAssetProgress();
            resolve();
          },
          { once: true }
        );
      }
    });

    // Fail-safe ceiling so a stalled network subresource never traps the visitor
    const allAssetsReady = Promise.race([
      Promise.all([fontsPromise, portraitPromise, domPromise]),
      new Promise<void>((resolve) => window.setTimeout(resolve, 3800)),
    ]);

    // =========================================================================
    // 5-BEAT OPENING SCENE CHOREOGRAPHY
    // =========================================================================
    const lineEl = horizonLineRef.current;
    const yEl = yCharRef.current;
    const dotEl = dotCharRef.current;
    const midClipEl = middleClipRef.current;
    const midInnerEl = middleInnerRef.current;
    const identityEl = identityWrapRef.current;
    const veilTopEl = veilTopRef.current;
    const veilBottomEl = veilBottomRef.current;
    const nameChars = rootRef.current
      ? gsap.utils.toArray<HTMLElement>("[data-scene-char]", rootRef.current)
      : [];

    if (
      !lineEl ||
      !yEl ||
      !dotEl ||
      !midClipEl ||
      !midInnerEl ||
      !identityEl ||
      !veilTopEl ||
      !veilBottomEl
    ) {
      announceReady();
      setUnmounted(true);
      return;
    }

    // Initial silent off-white stage
    gsap.set(lineEl, { scaleX: 0, opacity: 0 });
    gsap.set([yEl, dotEl], { yPercent: 115, opacity: 0 });
    gsap.set(midClipEl, { width: 0 });
    gsap.set(nameChars, { yPercent: 110, opacity: 0 });
    if (canvas) gsap.set(canvas, { opacity: 0 });

    const runScene = async () => {
      // BEAT 1 & 2: Clean off-white screen; fine horizontal line draws and Y. monogram reveals itself
      await new Promise<void>((resolve) => {
        const introTl = gsap.timeline({
          onComplete: resolve,
        });

        introTl
          .to(
            lineEl,
            {
              opacity: 1,
              scaleX: 0.095,
              duration: 0.54,
              ease: "expo.inOut",
              onStart: () => {
                monogramRevealed = true;
              },
            },
            0.12
          )
          .to(
            [yEl, dotEl],
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.56,
              stagger: 0.05,
              ease: "expo.out",
            },
            0.22
          );
      });

      if (cancelled) return;

      // Ensure self-hosted logo font metrics are decoded before measuring full-name expansion
      await fontsPromise;
      if (cancelled) return;

      // BEAT 3: Full name appears via smooth typographic expansion (Y. -> YOGESH TUNDIYA.)
      // while atmospheric background canvas starts responding to cursor movement
      canvasInteractive = true;
      const expandedWidth = midInnerEl.scrollWidth;

      await new Promise<void>((resolve) => {
        const nameTl = gsap.timeline({ onComplete: resolve });

        if (canvas) {
          nameTl.to(
            canvas,
            {
              opacity: 1,
              duration: 0.55,
              ease: "power2.out",
            },
            0
          );
        }

        nameTl
          .to(
            midClipEl,
            {
              width: expandedWidth,
              duration: 0.58,
              ease: "expo.inOut",
            },
            0
          )
          .to(
            lineEl,
            {
              scaleX: 0.24,
              duration: 0.58,
              ease: "expo.inOut",
              overwrite: "auto",
            },
            0
          )
          .to(
            nameChars,
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.48,
              stagger: 0.019,
              ease: "expo.out",
            },
            0.08
          );
      });

      if (cancelled) return;

      // Actual duration depends on real asset readiness (resolves immediately if already cached,
      // or holds the interactive atmospheric identity scene cleanly until hero assets finish decoding)
      await allAssetsReady;
      if (cancelled) return;

      // BEAT 4 & FINAL TRANSITION:
      // The fine horizontal line stretches across the viewport; homepage hero begins appearing
      // behind the loader, then the loader parts through a smooth horizon aperture mask.
      const exitTl = gsap.timeline({
        onComplete: () => {
          if (!cancelled) {
            playedInSpaLifecycle = true;
            setUnmounted(true);
          }
        },
      });

      exitTl
        // Line stretches across 100% of the viewport
        .to(
          lineEl,
          {
            scaleX: 1,
            duration: 0.48,
            ease: "expo.inOut",
            overwrite: "auto",
          },
          0
        )
        // Trigger Hero choreography right as the line reaches across the viewport
        // and soften veil slightly so the hero begins emerging behind the loader
        .call(announceReady, [], 0.08)
        .to(
          [veilTopEl, veilBottomEl],
          {
            opacity: 0.86,
            duration: 0.38,
            ease: "power2.out",
          },
          0.1
        )
        .to(
          canvas,
          {
            opacity: 0,
            duration: 0.34,
            ease: "power2.out",
          },
          0.14
        )
        // Identity lockup & horizon line dissolve gracefully into the transition
        .to(
          identityEl,
          {
            y: -16,
            opacity: 0,
            duration: 0.42,
            ease: "power3.inOut",
          },
          0.26
        )
        .to(
          lineEl,
          {
            opacity: 0,
            duration: 0.34,
            ease: "power2.out",
          },
          0.38
        )
        // Architectural clip-path aperture parts cleanly from the stretched horizon line
        .to(
          veilTopEl,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.76,
            ease: "expo.inOut",
          },
          0.32
        )
        .to(
          veilBottomEl,
          {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 0.76,
            ease: "expo.inOut",
          },
          0.32
        );
    };

    runScene();

    return () => {
      cancelled = true;
      gsap.killTweensOf([
        lineEl,
        yEl,
        dotEl,
        midClipEl,
        identityEl,
        veilTopEl,
        veilBottomEl,
        canvas,
        ...nameChars,
      ]);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", setupAtmosCanvas);
      document.body.classList.remove("preloader-lock");
    };
  }, []);

  if (unmounted) return null;

  return (
    <div className={styles.sceneRoot} ref={rootRef} aria-hidden="true">
      {/* Overlapping off-white architectural planes that part via clip-path from the horizon */}
      <div className={styles.veilTop} ref={veilTopRef} />
      <div className={styles.veilBottom} ref={veilBottomRef} />

      {/* Whisper-subtle atmospheric cursor-reactive field (activates in Beat 3) */}
      <canvas className={styles.atmosCanvas} ref={canvasRef} />

      {/* Central Identity Stage */}
      <div className={styles.identityStage}>
        <div className={styles.monogramMask} ref={identityWrapRef}>
          <div className={styles.wordmarkRow}>
            <span className={styles.leadGlyph} ref={yCharRef}>
              Y
            </span>

            <span className={styles.expandClip} ref={middleClipRef}>
              <span className={styles.expandInner} ref={middleInnerRef}>
                {REST_OF_NAME.split("").map((ch, idx) => (
                  <span
                    key={idx}
                    className={styles.nameChar}
                    data-scene-char
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                ))}
              </span>
            </span>

            <span
              className={styles.periodMark}
              ref={dotCharRef}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Full-viewport fine horizontal rule */}
        <div className={styles.horizonAnchor}>
          <div className={styles.horizonLine} ref={horizonLineRef} />
        </div>
      </div>
    </div>
  );
}
