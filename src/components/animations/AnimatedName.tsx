"use client";

import { motion } from "framer-motion";

const NAME = "Abdul Rehman";

/**
 * Letter-by-letter 3D flip reveal with spring stagger and a lift on hover.
 */
export default function AnimatedName({ className = "" }: { className?: string }) {
  return (
    <h1
      aria-label={NAME}
      className={`[perspective:600px] ${className}`}
    >
      {NAME.split("").map((ch, i) => {
        if (ch === " ") {
          return (
            <span key={`space-${i}`} aria-hidden="true" className="inline-block">
              &nbsp;
            </span>
          );
        }

        return (
          <motion.span
            key={`${ch}-${i}`}
            aria-hidden="true"
            className="inline-block will-change-transform"
            initial={{ opacity: 0, y: "0.7em", rotateX: -90, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
            transition={{
              delay: 0.2 + i * 0.04,
              type: "spring",
              stiffness: 170,
              damping: 14,
            }}
            whileHover={{
              y: -8,
              scale: 1.1,
              color: "#ffffff",
              transition: { duration: 0.2 },
            }}
          >
            {ch}
          </motion.span>
        );
      })}
    </h1>
  );
}
