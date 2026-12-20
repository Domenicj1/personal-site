"use client";

import { useEffect, useRef, useState } from "react";

type Props = { src: string; alt: string };

export default function GlitchFlashHeadshot({ src, alt }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [glitching, setGlitching] = useState(true);

  useEffect(() => {
    if (!glitching) return;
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

    let rafId: number;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = "bold 18px Menlo, Consolas, monospace";
      ctx.textBaseline = "top";
      ctx.textAlign = "center";
      const count = 8 + Math.floor(Math.random() * 12);
      for (let i = 0; i < count; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const ch = String(Math.floor(Math.random() * 10));
        ctx.fillStyle = `rgba(255, 255, 255, ${0.65 + Math.random() * 0.35})`;
        ctx.fillText(ch, x, y);
      }
      rafId = requestAnimationFrame(draw);
    };
    draw();

    const stopTimer = window.setTimeout(() => {
      cancelAnimationFrame(rafId);
      setGlitching(false);
    }, 550);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(stopTimer);
    };
  }, [glitching]);

  return (
    <div
      className={`relative h-48 w-48 shrink-0 sm:h-72 sm:w-72 ${
        glitching ? "glitch-flash-shake" : ""
      }`}
    >
      {glitching && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt=""
            aria-hidden="true"
            className="glitch-ghost-red pointer-events-none absolute inset-0 h-full w-full rounded-full object-cover"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt=""
            aria-hidden="true"
            className="glitch-ghost-cyan pointer-events-none absolute inset-0 h-full w-full rounded-full object-cover"
          />
        </>
      )}

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="relative h-full w-full rounded-full border border-border object-cover shadow-sm"
      />

      {glitching && (
        <>
          <div
            aria-hidden="true"
            className="glitch-scanlines pointer-events-none absolute inset-0 rounded-full"
          />
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full rounded-full"
          />
        </>
      )}
    </div>
  );
}
