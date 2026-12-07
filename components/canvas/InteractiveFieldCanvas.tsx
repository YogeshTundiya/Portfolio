"use client";

import { useEffect, useRef } from "react";

interface FieldNode {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phaseX: number;
  phaseY: number;
  freqX: number;
  freqY: number;
  amp: number;
  energy: number;
}

export function InteractiveFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotionMq = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const coarsePointerMq = window.matchMedia("(pointer: coarse)");

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: FieldNode[] = [];
    let rafId = 0;
    let isVisible = document.visibilityState === "visible";

    const pointer = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      vx: 0,
      vy: 0,
      speed: 0,
      active: false,
    };

    const buildField = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width <= 768 || coarsePointerMq.matches;
      const spacing = isMobile ? 155 : 122;
      const cols = Math.max(4, Math.ceil(width / spacing));
      const rows = Math.max(4, Math.ceil(height / spacing));
      const cellW = width / cols;
      const cellH = height / rows;

      const nextNodes: FieldNode[] = [];
      let seed = 17;
      const pseudoRand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const jitterX = (pseudoRand() - 0.5) * cellW * 0.62;
          const jitterY = (pseudoRand() - 0.5) * cellH * 0.62;
          const hx = (c + 0.5) * cellW + jitterX;
          const hy = (r + 0.5) * cellH + jitterY;
          nextNodes.push({
            homeX: hx,
            homeY: hy,
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            phaseX: pseudoRand() * Math.PI * 2,
            phaseY: pseudoRand() * Math.PI * 2,
            freqX: 0.22 + pseudoRand() * 0.26,
            freqY: 0.18 + pseudoRand() * 0.24,
            amp: isMobile ? 5 + pseudoRand() * 5 : 8 + pseudoRand() * 9,
            energy: 0,
          });
        }
      }
      nodes = nextNodes;
    };

    const drawStaticReduced = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = "rgba(14, 15, 18, 0.09)";
        ctx.beginPath();
        ctx.arc(n.homeX, n.homeY, 1.05, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    buildField();

    if (reducedMotionMq.matches) {
      drawStaticReduced();
      const onResizeReduced = () => {
        buildField();
        drawStaticReduced();
      };
      window.addEventListener("resize", onResizeReduced);
      return () => {
        window.removeEventListener("resize", onResizeReduced);
      };
    }

    let lastTime = performance.now();

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (!isVisible) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.033, Math.max(0.008, (now - lastTime) / 1000));
      lastTime = now;
      const t = now * 0.001;

      if (pointer.active) {
        const prevX = pointer.smoothX;
        const prevY = pointer.smoothY;
        const lerp = 1 - Math.exp(-14 * dt);
        pointer.smoothX += (pointer.x - pointer.smoothX) * lerp;
        pointer.smoothY += (pointer.y - pointer.smoothY) * lerp;
        pointer.vx = (pointer.smoothX - prevX) / dt;
        pointer.vy = (pointer.smoothY - prevY) / dt;
        const instSpeed = Math.hypot(pointer.vx, pointer.vy);
        pointer.speed += (Math.min(1200, instSpeed) - pointer.speed) * 0.14;
      } else {
        pointer.speed *= 0.92;
      }

      ctx.clearRect(0, 0, width, height);

      const influenceRadius = 215;
      const influenceSq = influenceRadius * influenceRadius;
      const linkDist = width <= 768 ? 148 : 168;
      const linkDistSq = linkDist * linkDist;

      // Update node positions with harmonic drift + smooth spring cursor field
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const targetX =
          n.homeX +
          Math.sin(t * n.freqX + n.phaseX) * n.amp +
          Math.cos(t * 0.15 + n.phaseY) * (n.amp * 0.35);
        const targetY =
          n.homeY +
          Math.cos(t * n.freqY + n.phaseY) * n.amp +
          Math.sin(t * 0.13 + n.phaseX) * (n.amp * 0.35);

        // Soft spring toward organic home anchor
        let ax = (targetX - n.x) * 14;
        let ay = (targetY - n.y) * 14;

        let targetEnergy = 0;

        if (pointer.active) {
          const dx = n.x - pointer.smoothX;
          const dy = n.y - pointer.smoothY;
          const dSq = dx * dx + dy * dy;

          if (dSq < influenceSq && dSq > 1) {
            const dist = Math.sqrt(dSq);
            const falloff = Math.pow(1 - dist / influenceRadius, 2);
            const invDist = 1 / dist;
            const nx = dx * invDist;
            const ny = dy * invDist;

            // Gentle inner cushion repulsion + subtle tangential wake glide
            const push = falloff * 520;
            const swirl = falloff * Math.min(1, pointer.speed / 500) * 180;
            ax += nx * push + -ny * swirl + pointer.vx * falloff * 0.28;
            ay += ny * push + nx * swirl + pointer.vy * falloff * 0.28;
            targetEnergy = falloff;
          }
        }

        n.vx = (n.vx + ax * dt) * Math.exp(-5.4 * dt);
        n.vy = (n.vy + ay * dt) * Math.exp(-5.4 * dt);
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        n.energy += (targetEnergy - n.energy) * (1 - Math.exp(-8 * dt));
      }

      // Draw delicate connecting filaments
      ctx.lineWidth = 0.7;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq >= linkDistSq) continue;

          const distRatio = 1 - Math.sqrt(dSq) / linkDist;
          const pairEnergy = Math.max(a.energy, b.energy);

          // Ambient connections stay whisper-faint; cursor-energized filaments bloom subtly in Signature Orange
          const baseAlpha = distRatio * 0.048;
          const activeAlpha = distRatio * pairEnergy * 0.22;
          const alpha = baseAlpha + activeAlpha;
          if (alpha < 0.012) continue;

          if (pairEnergy > 0.16) {
            ctx.strokeStyle = `rgba(250, 95, 5, ${alpha.toFixed(3)})`;
          } else {
            ctx.strokeStyle = `rgba(14, 15, 18, ${alpha.toFixed(3)})`;
          }

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Draw refined points
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const radius = 1.05 + n.energy * 0.85;
        if (n.energy > 0.18) {
          const accentAlpha = 0.18 + n.energy * 0.42;
          ctx.fillStyle = `rgba(250, 95, 5, ${accentAlpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = "rgba(14, 15, 18, 0.13)";
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (!pointer.active) {
        pointer.smoothX = e.clientX;
        pointer.smoothY = e.clientY;
        pointer.active = true;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibility = () => {
      isVisible = document.visibilityState === "visible";
    };

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(buildField, 140);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 1,
        pointerEvents: "none",
      }}
    />
  );
}
