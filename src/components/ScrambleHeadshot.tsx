"use client";

import { useEffect, useRef, useState } from "react";

type Props = { src: string; alt: string };

export default function ScrambleHeadshot({ src, alt }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealing, setRevealing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const cell = 13;
    const cols = Math.max(1, Math.floor(w / cell));
    const rows = Math.max(1, Math.floor(h / cell));

    ctx.font = `${cell - 1}px Menlo, Consolas, monospace`;
    ctx.textBaseline = "top";
    ctx.textAlign = "center";

    let rafId: number;
    let last = 0;
    const draw = (t: number) => {
      // Throttle to ~14 fps for a readable scramble (not a motion blur)
      if (t - last > 70) {
        last = t;
        ctx.clearRect(0, 0, w, h);
        ctx.font = `${cell - 1}px Menlo, Consolas, monospace`;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (Math.random() > 0.45) continue;
            const ch = String(Math.floor(Math.random() * 10));
            const alpha = 0.6 + Math.random() * 0.4;
            ctx.fillStyle = `rgba(31, 78, 140, ${alpha})`;
            ctx.fillText(ch, c * cell + cell / 2, r * cell + 1);
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    const revealTimer = window.setTimeout(() => setRevealing(true), 1000);
    const stopTimer = window.setTimeout(() => cancelAnimationFrame(rafId), 2200);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(revealTimer);
      window.clearTimeout(stopTimer);
    };
  }, []);

  return (
    <div className="relative h-48 w-48 shrink-0 sm:h-72 sm:w-72">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full rounded-full border border-border object-cover shadow-sm"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full rounded-full transition-opacity duration-[800ms] ease-out ${revealing ? "opacity-0" : "opacity-100"}`}
      />
    </div>
  );
}
