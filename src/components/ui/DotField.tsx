"use client";

import { useEffect, useRef } from "react";

const GAP = 12; // px between dots
const BASE_R = 0.9; // dot radius at rest
const MAX_R = 2; // dot radius right under the pointer
const REACH = 110; // px around the pointer that reacts
const PUSH = 10; // px a dot is pushed away at most
const EASE = 0.14; // how fast dots follow (0–1)

type Dot = { x: number; y: number; dx: number; dy: number; s: number };

/**
 * Grid of dots on a canvas. Near the mouse dots grow, brighten and
 * push away, then ease back. Listens on the parent, so content above it (the dock) still works.
 * Reduced motion and touch screens: drawn once, static, so it costs nothing while a finger scrolls over it.
 */
export function DotField({
  color = "255 255 255",
  baseAlpha = 0.18,
  peakAlpha = 0.85,
  className = "",
}: {
  color?: string; // "r g b"
  baseAlpha?: number; // opacity at rest
  peakAlpha?: number; // opacity right under the pointer
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches;
    let dots: Dot[] = [];
    let w = 0;
    let h = 0;
    let px = -9999;
    let py = -9999;
    let raf = 0;

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      const ox = (w % GAP) / 2 + GAP / 2;
      const oy = (h % GAP) / 2 + GAP / 2;
      for (let y = oy; y < h; y += GAP) for (let x = ox; x < w; x += GAP) dots.push({ x, y, dx: 0, dy: 0, s: 0 });
      draw();
    };

    // One frame: move each dot toward its target, draw it. Returns true while anything is still moving.
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      let moving = false;
      for (const d of dots) {
        const vx = d.x - px;
        const vy = d.y - py;
        const dist = Math.hypot(vx, vy);
        const t = dist < REACH ? 1 - dist / REACH : 0; // 1 under the pointer, 0 at the edge
        const k = t * t; // softer falloff
        const tx = dist > 0 ? (vx / dist) * PUSH * k : 0;
        const ty = dist > 0 ? (vy / dist) * PUSH * k : 0;
        d.dx += (tx - d.dx) * EASE;
        d.dy += (ty - d.dy) * EASE;
        d.s += (k - d.s) * EASE;
        if (Math.abs(tx - d.dx) > 0.05 || Math.abs(ty - d.dy) > 0.05 || Math.abs(k - d.s) > 0.005) moving = true;

        ctx.fillStyle = `rgb(${color} / ${baseAlpha + (peakAlpha - baseAlpha) * d.s})`;
        ctx.beginPath();
        ctx.arc(d.x + d.dx, d.y + d.dy, BASE_R + (MAX_R - BASE_R) * d.s, 0, Math.PI * 2);
        ctx.fill();
      }
      return moving;
    };

    const loop = () => {
      raf = draw() ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!raf && !reduce) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      kick();
    };
    const onLeave = () => {
      px = py = -9999;
      kick();
    };

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(host);
    if (!reduce) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerdown", onMove);
      host.addEventListener("pointerleave", onLeave);
      host.addEventListener("pointercancel", onLeave);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointercancel", onLeave);
    };
  }, [color, baseAlpha, peakAlpha]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 size-full ${className}`} />;
}
