"use client";

/* Christmas snowfall behind the homepage hero (owner, 1 Dec 2026: "show a
   snow fall effect on our home page hero section"). One canvas of white
   flakes over the Christmas sky (season.css): soft dots plus a few six-arm
   crystals, drifting with a little sway. Moving the
   mouse over the hero blows the nearby flakes aside and drags them a
   little along with it (owner, 1 Dec 2026).

   Kept light: starts after the page is idle, stops while the hero is off
   screen or the tab is hidden, fewer flakes on phones, and nothing at all
   for reduced-motion visitors. The season dates live in season.ts; the
   visitor's own clock is checked too. */

import { useEffect, useRef } from "react";
import { isChristmas } from "./season";

type Flake = {
  x: number;
  y: number;
  r: number;
  vy: number;
  sway: number;
  phase: number;
  alpha: number;
  crystal: boolean;
  spin: number;
  angle: number;
  /** Push from the mouse, fading each frame. */
  px: number;
  py: number;
};

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));

/** Reach of the mouse, in px. */
const REACH = 140;

function makeFlake(w: number, h: number, top: boolean): Flake {
  const crystal = Math.random() < 0.3;
  const r = crystal ? rand(6, 11) : rand(1.6, 3.8);
  return {
    x: rand(0, w),
    y: top ? rand(-h * 0.15, -r) : rand(0, h),
    r,
    vy: rand(0.35, 1.05) * (crystal ? 0.8 : 1),
    sway: rand(0.3, 1.1),
    phase: rand(0, Math.PI * 2),
    alpha: rand(0.6, 1),
    crystal,
    spin: rand(-0.008, 0.008),
    angle: rand(0, Math.PI),
    px: 0,
    py: 0,
  };
}

/** Six arms with a small branch on each. */
function drawCrystal(ctx: CanvasRenderingContext2D, f: Flake) {
  ctx.save();
  ctx.translate(f.x, f.y);
  ctx.rotate(f.angle);
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -f.r);
    ctx.moveTo(0, -f.r * 0.55);
    ctx.lineTo(-f.r * 0.28, -f.r * 0.78);
    ctx.moveTo(0, -f.r * 0.55);
    ctx.lineTo(f.r * 0.28, -f.r * 0.78);
    ctx.rotate(Math.PI / 3);
  }
  ctx.stroke();
  ctx.restore();
}

export function HeroSnow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !isChristmas()) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    const host = canvas.parentElement;
    if (!ctx || !host) return;

    let w = 0;
    let h = 0;
    const flakes: Flake[] = [];
    let raf = 0;
    let onScreen = true;
    let t = 0;
    let last = 0;
    // Mouse position in hero coordinates, and how far it moved last event.
    const mouse = { x: 0, y: 0, vx: 0, vy: 0, on: false };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // About one flake per 11,000 px² of hero (≈ 45 on a phone, 120
      // on a wide screen).
      const count = Math.round(Math.min(120, Math.max(45, (w * h) / 11000)));
      while (flakes.length < count) flakes.push(makeFlake(w, h, false));
      flakes.length = count;
    };

    // Steps are per 60 Hz frame, scaled by real time so 120 Hz screens
    // don't snow twice as fast.
    const frame = (now: number) => {
      const k = last ? Math.min((now - last) / 16.7, 3) : 1;
      last = now;
      t += k;
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1.4;
      ctx.lineCap = "round";
      const fade = Math.pow(0.93, k);
      for (const f of flakes) {
        if (mouse.on) {
          const dx = f.x - mouse.x;
          const dy = f.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < REACH && d > 0.5) {
            const near = 1 - d / REACH;
            f.px = clamp(f.px + ((dx / d) * 0.9 + mouse.vx * 0.06) * near * k, 6);
            f.py = clamp(f.py + ((dy / d) * 0.9 + mouse.vy * 0.06) * near * k, 6);
          }
        }
        f.px *= fade;
        f.py *= fade;
        f.y += (f.vy + f.py) * k;
        f.x += (Math.sin(t * 0.012 + f.phase) * f.sway * 0.35 + 0.12 + f.px) * k;
        f.angle += (f.spin + f.px * 0.01) * k;
        if (f.y - f.r > h || f.x - f.r > w || f.x + f.r < 0) {
          Object.assign(f, makeFlake(w, h, true));
        }
        if (f.crystal) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${f.alpha})`;
          drawCrystal(ctx, f);
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      mouse.vx *= Math.pow(0.7, k);
      mouse.vy *= Math.pow(0.7, k);
      raf = requestAnimationFrame(frame);
    };

    // Mouse only: on touch screens a swipe is a scroll, not a breeze.
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = host.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      mouse.vx = mouse.on ? x - mouse.x : 0;
      mouse.vy = mouse.on ? y - mouse.y : 0;
      mouse.x = x;
      mouse.y = y;
      mouse.on = true;
    };
    const onLeave = () => {
      mouse.on = false;
    };

    const run = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (onScreen && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const ro = new ResizeObserver(size);
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      run();
    });
    const start = () => {
      size();
      ro.observe(host);
      io.observe(host);
      document.addEventListener("visibilitychange", run);
      host.addEventListener("pointermove", onMove, { passive: true });
      host.addEventListener("pointerleave", onLeave);
      canvas.style.opacity = "1";
    };

    // Wait for the page to settle so the hero paints first.
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 2000 })
      : window.setTimeout(start, 800);

    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", run);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="tw:pointer-events-none tw:absolute tw:inset-0 tw:-z-1 tw:size-full tw:opacity-0 tw:transition-opacity tw:duration-1000"
    />
  );
}
