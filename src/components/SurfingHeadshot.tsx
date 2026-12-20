"use client";

import { motion } from "framer-motion";

type Props = {
  src: string;
  alt: string;
};

export default function SurfingHeadshot({ src, alt }: Props) {
  return (
    <div className="relative shrink-0">
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 800 200"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-[40rem] -translate-x-[88%] -translate-y-1/2 text-accent/55 sm:w-[54rem] sm:h-56"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 5.5, times: [0, 0.18, 0.75, 1], ease: "easeInOut" }}
      >
        <defs>
          <path
            id="surf-wave-path"
            d="M 0 100 Q 100 30, 200 100 T 400 100 T 600 100 T 800 100"
            fill="none"
          />
        </defs>
        <text
          fill="currentColor"
          style={{ fontFamily: "Menlo, Consolas, monospace", fontSize: "15px" }}
        >
          <textPath href="#surf-wave-path" startOffset="0">
            {"const surf = async (code) => { const wave = await code.ride(); return wave.crest(); }  ~  🏄  model.train()  loss.backward()  for epoch in range(100)  ~"}
          </textPath>
        </text>
      </motion.svg>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <motion.img
        src={src}
        alt={alt}
        className="relative h-48 w-48 rounded-full border border-border object-cover shadow-sm sm:h-72 sm:w-72"
        initial={{ x: "-140%", y: -5, rotate: -10, opacity: 0 }}
        animate={{
          x: ["-140%", "-95%", "-60%", "-30%", "-10%", "0%"],
          y: [-5, 16, -22, 18, -8, 0],
          rotate: [-10, 8, -7, 5, -2, 0],
          opacity: [0, 1, 1, 1, 1, 1],
        }}
        transition={{ duration: 5, times: [0, 0.2, 0.4, 0.6, 0.8, 1], ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
