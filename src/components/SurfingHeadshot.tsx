"use client";

import { motion } from "framer-motion";

type Props = { src: string; alt: string };

const CODE_LINES = [
  "model = nn.Sequential(nn.Linear(784, 256), nn.ReLU(), nn.Dropout(0.2), nn.Linear(256, 10))",
  "loss_fn = nn.CrossEntropyLoss()",
  "optimizer = torch.optim.AdamW(model.parameters(), lr=1e-3, weight_decay=0.01)",
  "scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=epochs)",
  "for epoch in range(epochs):",
  "    model.train()",
  "    for x, y in train_loader:",
  "        pred = model(x)",
  "        loss = loss_fn(pred, y)",
  "        loss.backward()",
  "        optimizer.step()",
  "        optimizer.zero_grad()",
  "    scheduler.step()",
  "# wandb.log({\"loss\": loss.item(), \"lr\": scheduler.get_last_lr()[0]})",
];

const BASE_Y = 60;
const LINE_H = 42;

export default function SurfingHeadshot({ src, alt }: Props) {
  return (
    <div className="relative shrink-0">
      {/* Wave of ML code — rises up on load, settles behind the photo */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 1200 650"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute left-1/2 top-24 h-[38rem] w-[72rem] -translate-x-[62%] text-accent sm:top-28 sm:h-[42rem] sm:w-[88rem]"
        initial={{ y: 120, opacity: 0 }}
        animate={{ y: 0, opacity: [0, 0.75, 0.75, 0.35] }}
        transition={{ duration: 5.5, times: [0, 0.22, 0.75, 1], ease: [0.22, 1, 0.36, 1] }}
      >
        <defs>
          {CODE_LINES.map((_, i) => {
            const y = BASE_Y + i * LINE_H;
            const amp = Math.max(70 - i * 4, 20);
            return (
              <path
                key={i}
                id={`wave-${i}`}
                d={`M 0 ${y} Q 180 ${y - amp}, 360 ${y} T 720 ${y} T 1080 ${y} L 1200 ${y}`}
                fill="none"
              />
            );
          })}
        </defs>
        {CODE_LINES.map((line, i) => (
          <text
            key={i}
            fill="currentColor"
            opacity={Math.max(0.95 - i * 0.045, 0.35)}
            style={{
              fontFamily: "Menlo, Consolas, monospace",
              fontSize: `${Math.max(16 - i * 0.25, 13)}px`,
              fontWeight: i < 2 ? 600 : 400,
            }}
          >
            <textPath href={`#wave-${i}`} startOffset="0">
              {line}
            </textPath>
          </text>
        ))}
      </motion.svg>

      {/* Headshot — surfs in along the top crest */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <motion.img
        src={src}
        alt={alt}
        className="relative z-10 h-48 w-48 rounded-full border border-border object-cover shadow-lg sm:h-72 sm:w-72"
        initial={{ x: "-180%", y: 40, rotate: -22, opacity: 0 }}
        animate={{
          x: ["-180%", "-120%", "-75%", "-35%", "-10%", "0%"],
          y: [40, -30, 24, -38, 12, 0],
          rotate: [-22, 14, -10, 16, -5, 0],
          opacity: [0, 1, 1, 1, 1, 1],
        }}
        transition={{
          duration: 5,
          times: [0, 0.2, 0.4, 0.6, 0.8, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
      />
    </div>
  );
}
