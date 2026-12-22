"use client";

import { motion } from "framer-motion";

const symbols = [
  { char: "</>", left: "6%", top: "20%", size: "text-2xl", duration: 8, delay: 0, drift: 16, rotate: 8 },
  { char: "{ }", left: "12%", top: "68%", size: "text-xl", duration: 10, delay: 1.2, drift: 22, rotate: -10 },
  { char: "( )", left: "88%", top: "30%", size: "text-xl", duration: 9, delay: 0.6, drift: 18, rotate: 6 },
  { char: ";", left: "80%", top: "74%", size: "text-3xl", duration: 7, delay: 1.8, drift: 14, rotate: -6 },
  { char: "=>", left: "22%", top: "38%", size: "text-lg", duration: 11, delay: 0.3, drift: 20, rotate: 4 },
  { char: "[]", left: "72%", top: "14%", size: "text-lg", duration: 9.5, delay: 2.1, drift: 16, rotate: -8 },
];

const columns = [
  { left: "3%", text: "010110100101", delay: 0 },
  { left: "95%", text: "101001011010", delay: 1.4 },
];

/** Drifting code glyphs and binary columns behind the hero. */
export default function FloatingCode() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {symbols.map((s) => (
        <motion.span
          key={`${s.char}-${s.left}`}
          className={`absolute font-mono text-white/10 ${s.size}`}
          style={{ left: s.left, top: s.top }}
          animate={{ y: [0, -s.drift, 0], rotate: [0, s.rotate, 0], opacity: [0.15, 0.5, 0.15] }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          {s.char}
        </motion.span>
      ))}

      {columns.map((c) => (
        <div
          key={c.left}
          className="absolute top-1/4 font-mono text-[10px] leading-5 text-neon-cyan/15"
          style={{ left: c.left }}
        >
          {c.text.split("").map((ch, i) => (
            <span
              key={i}
              className="block animate-blink"
              style={{ animationDelay: `${(i % 5) * 0.3 + c.delay}s` }}
            >
              {ch}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
