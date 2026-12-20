"use client";

import { useEffect, useState } from "react";
import { Lottie } from "lottie-react";
import { motion } from "framer-motion";

type Props = { src: string; alt: string };

// To enable the wave: drop a Lottie JSON file at public/surf.json.
// Browse https://lottiefiles.com/free-animations/wave or /surf, pick one,
// download "Lottie JSON" format, save it as personal-site/public/surf.json.
const WAVE_URL = "/surf.json";

export default function SurfingHeadshot({ src, alt }: Props) {
  const [waveAvailable, setWaveAvailable] = useState(false);
  const [waveVisible, setWaveVisible] = useState(true);

  // Probe once to see if the file is present; if not, skip rendering it.
  useEffect(() => {
    fetch(WAVE_URL, { method: "HEAD" })
      .then((r) => setWaveAvailable(r.ok))
      .catch(() => setWaveAvailable(false));
  }, []);

  return (
    <div className="relative shrink-0">
      {waveAvailable && waveVisible && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[32rem] w-[48rem] -translate-x-[62%] -translate-y-1/2 sm:h-[40rem] sm:w-[64rem]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 5.5, times: [0, 0.15, 0.78, 1], ease: "easeInOut" }}
          onAnimationComplete={() => setWaveVisible(false)}
        >
          <Lottie src={WAVE_URL} loop={false} autoplay className="h-full w-full" />
        </motion.div>
      )}

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <motion.img
        src={src}
        alt={alt}
        className="relative z-10 h-48 w-48 rounded-full border border-border object-cover shadow-lg sm:h-72 sm:w-72"
        initial={{ x: "-170%", y: 40, rotate: -22, opacity: 0 }}
        animate={{
          x: ["-170%", "-115%", "-70%", "-35%", "-10%", "0%"],
          y: [40, -28, 22, -34, 12, 0],
          rotate: [-22, 14, -10, 16, -5, 0],
          opacity: [0, 1, 1, 1, 1, 1],
        }}
        transition={{ duration: 5, times: [0, 0.2, 0.4, 0.6, 0.8, 1], ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
