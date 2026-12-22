"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const OUTER_TICKS = 40;
const INNER_TICKS = 24;
const CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];

/**
 * Applotech-style loading screen: rotating tick rings around a monogram,
 * a counting percentage and a curtain exit. Plays on every full page load.
 */
export default function Preloader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const show = requestAnimationFrame(() => setVisible(true));
    const duration = 2000;
    const start = performance.now();
    let raf = 0;
    let timeout = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timeout = window.setTimeout(() => setVisible(false), 200);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(show);
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050505]"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: CURTAIN }}
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-cyan/10 blur-[120px]" />
          <div className="pointer-events-none absolute inset-4 border border-white/5 sm:inset-6" />

          <motion.div
            className="relative flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
              {/* Outer tick ring */}
              <div className="absolute inset-0 animate-spin-slow rounded-full border border-white/10">
                {Array.from({ length: OUTER_TICKS }).map((_, i) => (
                  <div
                    key={`o-${i}`}
                    className="absolute inset-0"
                    style={{ transform: `rotate(${(i * 360) / OUTER_TICKS}deg)` }}
                  >
                    <span
                      className={`absolute left-1/2 top-0 w-[2px] -translate-x-1/2 rounded-full ${
                        i % 4 === 0 ? "h-3 bg-neon-cyan" : "h-1.5 bg-white/25"
                      }`}
                    />
                  </div>
                ))}
              </div>

              {/* Inner tick ring, opposite direction */}
              <div className="absolute inset-[14%] animate-spin-slow rounded-full border border-white/10 [animation-direction:reverse] [animation-duration:14s]">
                {Array.from({ length: INNER_TICKS }).map((_, i) => (
                  <div
                    key={`i-${i}`}
                    className="absolute inset-0"
                    style={{ transform: `rotate(${(i * 360) / INNER_TICKS}deg)` }}
                  >
                    <span className="absolute left-1/2 top-0 h-1 w-px -translate-x-1/2 bg-neon-purple/70" />
                  </div>
                ))}
              </div>

              {/* Logo */}
              <div className="relative flex flex-col items-center">
                <div className="absolute top-2 h-20 w-20 rounded-full bg-neon-cyan/25 blur-2xl" />
                <img
                  src="/logo.png"
                  alt="Abdul Rehman logo"
                  width={88}
                  height={88}
                  className="relative h-16 w-16 object-contain drop-shadow-[0_0_18px_rgba(0,255,255,0.45)] sm:h-20 sm:w-20"
                />
                <span className="mt-2 block font-mono text-[9px] uppercase tracking-[0.45em] text-white/40">
                  Portfolio
                </span>
              </div>
            </div>

            <div className="mt-10 flex w-64 flex-col items-center gap-3">
              <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                <span>Loading</span>
                <span className="tabular-nums text-neon-cyan">
                  {String(progress).padStart(3, "0")}%
                </span>
              </div>
              <div className="h-px w-full overflow-hidden bg-white/10">
                <div
                  className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple transition-[width] duration-150 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-white/25">
                <span className="h-1 w-1 animate-pulse rounded-full bg-neon-cyan" />
                Initializing experience
              </div>
            </div>
          </motion.div>

          <div className="absolute bottom-6 left-6 hidden font-mono text-[10px] uppercase tracking-[0.35em] text-white/20 sm:block">
            Abdul Rehman
          </div>
          <div className="absolute bottom-6 right-6 hidden font-mono text-[10px] uppercase tracking-[0.35em] text-white/20 sm:block">
            Full Stack Developer
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
