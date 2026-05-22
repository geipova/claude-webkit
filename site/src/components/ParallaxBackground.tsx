"use client";

import { useScroll, useTransform, motion } from "framer-motion";

// Each paw has a fixed position on the page and a parallax speed.
// Lower speed = deeper layer (moves less). Higher speed = closer layer.
const paws = [
  { top: "8%",   left: "3%",   size: "text-3xl", opacity: 0.07, speed: 0.12 },
  { top: "15%",  right: "5%",  size: "text-2xl", opacity: 0.06, speed: 0.22 },
  { top: "28%",  left: "8%",   size: "text-4xl", opacity: 0.05, speed: 0.08 },
  { top: "35%",  right: "2%",  size: "text-xl",  opacity: 0.09, speed: 0.30 },
  { top: "48%",  left: "1%",   size: "text-2xl", opacity: 0.06, speed: 0.18 },
  { top: "55%",  right: "7%",  size: "text-3xl", opacity: 0.05, speed: 0.25 },
  { top: "65%",  left: "5%",   size: "text-xl",  opacity: 0.08, speed: 0.14 },
  { top: "72%",  right: "4%",  size: "text-4xl", opacity: 0.04, speed: 0.10 },
  { top: "82%",  left: "2%",   size: "text-2xl", opacity: 0.07, speed: 0.20 },
  { top: "90%",  right: "6%",  size: "text-3xl", opacity: 0.05, speed: 0.28 },
];

function PawLayer({ paw }: { paw: typeof paws[0] }) {
  const { scrollY } = useScroll();
  const maxScroll = 4000;
  const y = useTransform(scrollY, [0, maxScroll], [0, -maxScroll * paw.speed]);

  return (
    <motion.span
      style={{
        y,
        position: "fixed",
        top: paw.top,
        left: "left" in paw ? paw.left : undefined,
        right: "right" in paw ? paw.right : undefined,
        opacity: paw.opacity,
        pointerEvents: "none",
        zIndex: 0,
        userSelect: "none",
      }}
      className={paw.size}
    >
      🐾
    </motion.span>
  );
}

export default function ParallaxBackground() {
  return (
    <div aria-hidden="true" className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {paws.map((paw, i) => (
        <PawLayer key={i} paw={paw} />
      ))}
    </div>
  );
}
