"use client";

import { motion, Variants } from "framer-motion";

type Tag = "h1" | "h2" | "h3" | "p" | "span";

const tags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
} as const;

interface RevealTextProps {
  text: string;
  as?: Tag;
  className?: string;
  wordClassName?: string;
  delay?: number;
  trigger?: "mount" | "inView";
}

const container: Variants = {
  hidden: {},
  visible: (delay: number) => ({
    transition: { staggerChildren: 0.07, delayChildren: delay },
  }),
};

const word: Variants = {
  hidden: { y: "115%", opacity: 0, rotate: 5 },
  visible: {
    y: "0%",
    opacity: 1,
    rotate: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/**
 * Word-by-word masked reveal, inspired by the big typographic
 * headings on applotech.com.
 */
export default function RevealText({
  text,
  as = "h2",
  className = "",
  wordClassName = "",
  delay = 0,
  trigger = "inView",
}: RevealTextProps) {
  const MotionTag = tags[as];
  const words = text.split(" ");

  return (
    <MotionTag
      initial="hidden"
      custom={delay}
      variants={container}
      aria-label={text}
      className={className}
      {...(trigger === "mount"
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: { once: true } })}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[0.08em]"
        >
          <motion.span className={`inline-block ${wordClassName}`} variants={word}>
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
