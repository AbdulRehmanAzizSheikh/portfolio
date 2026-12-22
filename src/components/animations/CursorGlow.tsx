"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** Soft neon glow that follows the cursor (desktop / fine pointer only). */
export default function CursorGlow() {
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const springX = useSpring(x, { stiffness: 180, damping: 28, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 180, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed z-[45] h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 mix-blend-screen"
      style={{
        left: springX,
        top: springY,
        background:
          "radial-gradient(circle, rgba(0,255,255,0.12) 0%, rgba(168,85,247,0.07) 42%, transparent 70%)",
      }}
    />
  );
}
