"use client";

import { useEffect, useRef, useState } from "react";
import { FiX } from "react-icons/fi";
import { LuPartyPopper } from "react-icons/lu";
import "./newYear.css";

/* New Year on the homepage (owner, 31 Dec 2026): a floating button in the
   hero opens a full-screen night sky with fireworks and "Happy New Year
   2027 from Zonic Media". Rockets launch on their own; a click or tap
   anywhere sends one to that spot. Esc or the close button returns to the
   page. The pop-up only mounts while open, so the homepage HTML gains no
   extra text beyond the button. HomePage shows the button while
   season.ts says it is New Year. */

export function NewYearCelebration() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  return (
    <div className="ny-wrap">
      <button
        ref={button}
        type="button"
        className="ny-btn"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <span className="ny-btn-icon" aria-hidden="true">
          <LuPartyPopper />
        </span>
        <span>
          Celebrate <b>2027</b> with us
        </span>
        <i className="ny-btn-spark ny-btn-spark--a" aria-hidden="true" />
        <i className="ny-btn-spark ny-btn-spark--b" aria-hidden="true" />
      </button>
      {open && (
        <Fireworks
          onClose={() => {
            setOpen(false);
            button.current?.focus();
          }}
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------ fireworks */

type Spark = {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  color: string;
  size: number;
  drag: number;
  grav: number;
  glitter: boolean;
};
type Rocket = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  pal: string[];
};
type Flash = { x: number; y: number; r: number; life: number; color: string };

/* Brand blue, gold and lime first, then party colours. */
const PALETTES = [
  ["#2567e8", "#8fb4ff", "#ffffff"],
  ["#fdc115", "#ffe28a", "#fff6d6"],
  ["#dcfc7c", "#f2ffc2", "#ffffff"],
  ["#a78bfa", "#e4d9ff", "#ffffff"],
  ["#ff6fae", "#ffc8e1", "#ffffff"],
  ["#5ad7ff", "#d4f5ff", "#ffffff"],
];
const KINDS = ["peony", "peony", "ring", "willow", "crackle"] as const;
const ROCKET_G = 0.06;
const MAX_SPARKS = 2400;

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(list: readonly T[]) => list[(Math.random() * list.length) | 0];

function Fireworks({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fireAt = useRef<(x: number, y: number) => void>(() => {});
  // Close the modal first: the page is inert while it is open, so focus can
  // only go back to the hero button once it has closed.
  const shut = () => {
    dialog.current?.close();
    onClose();
  };

  // Open as a modal (above the header and chat), and hold the page still.
  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal();
    const lenis = window.__appLenis;
    lenis?.stop();
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      lenis?.start();
      root.style.overflow = before;
    };
  }, []);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = "round";
    };
    resize();
    window.addEventListener("resize", resize);

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    const flashes: Flash[] = [];
    // Bursts and spark counts shrink on small screens.
    const scale = () => Math.min(1.1, Math.max(0.6, w / 1300));

    const spark = (s: Omit<Spark, "px" | "py">) => {
      if (sparks.length < MAX_SPARKS) sparks.push({ ...s, px: s.x, py: s.y });
    };

    const explode = (x: number, y: number, pal: string[]) => {
      const s = scale();
      const kind = pick(KINDS);
      flashes.push({ x, y, r: 150 * s, life: 1, color: pal[0] });
      const count = Math.round((kind === "ring" ? 70 : 110) * s);
      for (let i = 0; i < count; i++) {
        const ring = kind === "ring";
        const a = ring ? (i / count) * Math.PI * 2 : Math.random() * Math.PI * 2;
        const willow = kind === "willow";
        const v =
          (ring ? rand(4.4, 4.8) : willow ? rand(1, 4.2) : rand(2.4, 5.6)) * s;
        spark({
          x,
          y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v,
          life: 1,
          decay: willow ? rand(0.005, 0.008) : rand(0.011, 0.018),
          color: willow ? pick(PALETTES[1]) : Math.random() < 0.75 ? pal[0] : pick(pal),
          size: willow ? 1.7 : rand(1.6, 2.4),
          drag: willow ? 0.975 : 0.962,
          grav: willow ? 0.03 : 0.045,
          glitter: kind === "crackle",
        });
      }
      // A ring gets a smaller second colour inside it.
      if (kind === "ring") {
        for (let i = 0; i < 40 * s; i++) {
          const a = Math.random() * Math.PI * 2;
          const v = rand(0.6, 2.2) * s;
          spark({
            x,
            y,
            vx: Math.cos(a) * v,
            vy: Math.sin(a) * v,
            life: 1,
            decay: rand(0.014, 0.022),
            color: pal[1],
            size: 1.8,
            drag: 0.955,
            grav: 0.04,
            glitter: true,
          });
        }
      }
    };

    // A rocket from the bottom edge that peaks at (x, ty).
    const launch = (x: number, ty: number) => {
      const y = h + 8;
      rockets.push({
        x,
        y,
        vx: rand(-0.35, 0.35),
        vy: -Math.sqrt(2 * ROCKET_G * Math.max(40, y - ty)),
        pal: pick(PALETTES),
      });
    };
    const launchRandom = () =>
      launch(w * rand(0.12, 0.88), h * rand(0.1, 0.42));

    const drawSparks = (dt: number, alpha: number, tail: number) => {
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        const k = Math.pow(s.drag, dt);
        s.vx *= k;
        s.vy = s.vy * k + s.grav * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= s.decay * dt;
        if (s.life <= 0) {
          sparks[i] = sparks[sparks.length - 1];
          sparks.pop();
          continue;
        }
        const flick = s.glitter && Math.random() < 0.5 ? 0.15 : 1;
        ctx.globalAlpha = Math.min(1, s.life * 1.2) * flick * alpha;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
        ctx.beginPath();
        // Live: a streak as long as a few frames of travel (the canvas is
        // cleared every frame). Still picture: the step just taken.
        ctx.moveTo(tail ? s.x - s.vx * tail : s.px, tail ? s.y - s.vy * tail : s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }
    };

    // Reduced motion: one still, long-exposure picture and no animation.
    if (still) {
      ctx.globalCompositeOperation = "lighter";
      [
        [0.18, 0.26],
        [0.82, 0.22],
        [0.5, 0.14],
        [0.3, 0.62],
        [0.72, 0.6],
      ].forEach(([fx, fy]) => explode(w * fx, h * fy, pick(PALETTES)));
      flashes.length = 0;
      for (let n = 0; n < 70; n++) drawSparks(1, 0.35, 0);
      return () => window.removeEventListener("resize", resize);
    }

    fireAt.current = (x, y) => {
      if (y > h * 0.72) explode(x, y, pick(PALETTES));
      else launch(x, y);
    };

    // An opening volley, then a rocket every half second or so.
    const start = performance.now();
    const volley = [
      [0, 0.22],
      [160, 0.78],
      [340, 0.5],
      [560, 0.34],
      [720, 0.66],
    ].map(([at, fx]) => ({ at: start + at, fx }));
    let next = start + 1100;
    let last = start;
    let raf = 0;

    const frame = (t: number) => {
      const dt = Math.min(3, (t - last) / 16.667);
      last = t;

      // A clean canvas every frame (fading the last frame instead left
      // faint lines where rockets had been); trails come from the streaks.
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      while (volley.length && volley[0].at <= t) {
        const v = volley.shift()!;
        launch(w * v.fx, h * rand(0.12, 0.36));
      }
      if (t >= next) {
        launchRandom();
        if (Math.random() < 0.3) launchRandom();
        next = t + rand(420, 1000);
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.vy += ROCKET_G * dt;
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        ctx.globalAlpha = 1;
        ctx.strokeStyle = "#ffe9c2";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(r.x - r.vx * 4, r.y - r.vy * 4);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();
        spark({
          x: r.x,
          y: r.y,
          vx: rand(-0.4, 0.4),
          vy: rand(0.4, 1.2),
          life: 0.7,
          decay: rand(0.03, 0.05),
          color: "#ffc77a",
          size: 1.3,
          drag: 0.94,
          grav: 0.02,
          glitter: true,
        });
        if (r.vy >= -0.4) {
          explode(r.x, r.y, r.pal);
          rockets.splice(i, 1);
        }
      }

      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        g.addColorStop(0, f.color);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = f.life * 0.28;
        ctx.fillStyle = g;
        ctx.fillRect(f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
        f.life -= 0.09 * dt;
        if (f.life <= 0) flashes.splice(i, 1);
      }

      drawSparks(dt, 1, 3.5);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      fireAt.current = () => {};
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="ny-dialog"
      aria-labelledby="ny-message"
      onCancel={(e) => {
        // Esc: unmount rather than leave a closed dialog behind.
        e.preventDefault();
        shut();
      }}
    >
      <span className="ny-stars" aria-hidden="true" />
      <canvas
        ref={canvas}
        className="ny-canvas"
        aria-hidden="true"
        onPointerDown={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          fireAt.current(e.clientX - box.left, e.clientY - box.top);
        }}
      />
      <div className="ny-copy" id="ny-message">
        <p className="ny-line">Happy New Year</p>
        <p className="ny-year">2027</p>
        <p className="ny-from">
          from <b>Zonic Media</b>
        </p>
      </div>
      <p className="ny-hint" aria-hidden="true">
        <span className="ny-hint-click">Click</span>
        <span className="ny-hint-tap">Tap</span> anywhere for more fireworks
      </p>
      <button
        type="button"
        className="ny-close"
        aria-label="Close"
        onClick={shut}
      >
        <FiX aria-hidden="true" />
      </button>
    </dialog>
  );
}
