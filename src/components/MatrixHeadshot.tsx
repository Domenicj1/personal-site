"use client";

import { useEffect, useRef, useState } from "react";

type Props = { src: string; alt: string };

export default function MatrixHeadshot({ src, alt }: Props) {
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

    const fontSize = 12;
    const cols = Math.max(1, Math.floor(w / fontSize));
    const drops: number[] = Array(cols)
      .fill(0)
      .map(() => Math.random() * h);
    const chars = "0123456789";

    ctx.fillStyle = "#0a0f1a";
    ctx.fillRect(0, 0, w, h);

    let rafId: number;
    const draw = () => {
      ctx.fillStyle = "rgba(10, 15, 26, 0.09)";
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "#00ff41";
      ctx.font = `${fontSize}px Menlo, Consolas, monospace`;
      ctx.textBaseline = "top";

      for (let i = 0; i < drops.length; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(ch, i * fontSize, drops[i]);
        if (drops[i] > h && Math.random() > 0.975) drops[i] = 0;
        drops[i] += fontSize;
      }

      rafId = requestAnimationFrame(draw);
    };

    draw();

    const revealTimer = window.setTimeout(() => setRevealing(true), 1800);
    const stopTimer = window.setTimeout(() => cancelAnimationFrame(rafId), 3200);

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
        className={`pointer-events-none absolute inset-0 h-full w-full rounded-full transition-opacity duration-[1200ms] ease-out ${revealing ? "opacity-0" : "opacity-100"}`}
      />
    </div>
  );
}
