"use client";

import { AnimatePresence, motion, Variants } from "framer-motion";
import { CodeXml, Briefcase, Mail, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import FloatingCode from "./animations/FloatingCode";
import Marquee from "./animations/Marquee";
import AnimatedName from "./animations/AnimatedName";
import CircularText from "./animations/CircularText";

const roles = [
  "Web Developer",
  "Full Stack Developer",
  "MERN Stack Developer",
  "React Developer",
  "Next.js Developer",
  "Node.js Developer",
  "Express.js Developer",
  "MongoDB Developer",
];

const roleVariants: Variants = {
  enter: (direction: number) => ({
    x: direction === 0 ? 300 : -300,
    y: direction === 0 ? 100 : -100,
    rotate: direction === 0 ? -30 : 30,
    opacity: 0,
    scale: 0.5,
    filter: "blur(10px)",
  }),
  center: {
    x: 0,
    y: 0,
    rotate: 0,
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 120, damping: 18 },
  },
  exit: (direction: number) => ({
    x: direction === 0 ? -300 : 300,
    y: direction === 0 ? -100 : 100,
    rotate: direction === 0 ? 30 : -30,
    opacity: 0,
    scale: 0.5,
    filter: "blur(10px)",
    transition: { duration: 0.8, ease: "easeIn" },
  }),
};

const marqueeItems = [
  "Full Stack Developer",
  "MERN Stack",
  "Next.js",
  "React",
  "Node.js",
  "MongoDB",
  "Express.js",
  "TypeScript",
  "Tailwind CSS",
  "Three.js",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const direction = roleIndex % 2;

  useEffect(() => {
    const interval = setInterval(
      () => setRoleIndex((i) => (i + 1) % roles.length),
      3200,
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20"
    >
      {/* Slow ambient color drift, inspired by the reference site's soft glow */}
      <div aria-hidden="true" className="hero-drift">
        <i />
        <i />
      </div>

      {/* Animated background grid */}
      <div className="absolute inset-0 animate-grid-pan bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 hidden bg-gradient-to-t from-background via-transparent to-background md:block"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-[40vw] w-[40vw] rounded-full bg-neon-cyan/5 blur-[100px]"></div>
        <div className="-ml-[10vw] h-[30vw] w-[30vw] rounded-full bg-neon-purple/5 blur-[100px]"></div>
      </div>

      <FloatingCode />

      {/* Rotating availability badge */}
      <div className="absolute right-6 top-28 hidden h-28 w-28 items-center justify-center text-neon-cyan/70 md:flex lg:right-12">
        <CircularText
          className="absolute inset-0"
          text="AVAILABLE FOR FREELANCE • OPEN TO WORK • "
        />
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#0a0a0a]/60 backdrop-blur-sm">
          <span className="absolute inset-0 rounded-full bg-neon-cyan/20 blur-md" />
          <img
            src="/logo.png"
            alt=""
            width={32}
            height={32}
            className="relative h-7 w-7 object-contain"
          />
        </span>
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 pb-20 pt-6 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-4 flex items-center justify-center gap-2 font-mono text-neon-cyan">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-neon-cyan" />
            Hi, my name is
          </span>
        </motion.div>

        <AnimatedName className="editorial-rise mb-6 text-4xl font-black tracking-tight text-foreground neon-text-cyan sm:text-5xl md:text-7xl lg:text-8xl" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8 flex min-h-[4rem] items-center justify-center md:h-20"
        >
          <h2 className="flex flex-wrap items-center justify-center gap-x-2 text-xl font-bold text-text-secondary sm:text-2xl md:text-4xl">
            <span>I am a</span>
            <span className="relative z-20 inline-flex h-[1.7em] items-center">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.span
                  key={roles[roleIndex]}
                  custom={direction}
                  variants={roleVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="relative z-20 inline-block whitespace-nowrap bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent will-change-transform"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-10 max-w-2xl px-4 text-base text-text-secondary sm:text-lg"
        >
          I build modern web applications. Currently focused on expanding my
          skills as a MERN Stack Developer. Exploring clean code, modern
          aesthetics, and performant user experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-12 flex flex-col gap-4 sm:flex-row"
        >
          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="#projects"
            className="group flex items-center justify-center rounded-md border border-neon-cyan bg-transparent px-8 py-3 font-medium text-neon-cyan transition-all duration-300 neon-glow-cyan-hover"
          >
            View Projects
            <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.a>
          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="#contact"
            className="group relative flex items-center justify-center overflow-hidden rounded-md bg-neon-cyan px-8 py-3 font-medium text-black transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,255,255,0.45)]"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">Contact Me</span>
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex space-x-6"
        >
          <motion.a
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/AbdulRehmanAzizSheikh"
            target="_blank"
            rel="noreferrer"
            className="text-text-secondary transition-colors duration-300 hover:text-neon-cyan"
          >
            <CodeXml className="h-6 w-6" />
          </motion.a>
          <motion.a
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href="https://linkedin.com/in/abdulrehmanazizsheikh"
            target="_blank"
            rel="noreferrer"
            className="text-text-secondary transition-colors duration-300 hover:text-neon-cyan"
          >
            <Briefcase className="h-6 w-6" />
          </motion.a>
          <motion.a
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:coderabdulrehman@gmail.com"
            className="text-text-secondary transition-colors duration-300 hover:text-neon-cyan"
          >
            <Mail className="h-6 w-6" />
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.a
          href="#about"
          aria-label="Scroll to about section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-6 flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.4em] text-text-secondary transition-colors hover:text-neon-cyan"
        >
          [ scroll ]
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1"
          >
            <span className="h-1.5 w-1 rounded-full bg-neon-cyan" />
          </motion.span>
        </motion.a>
      </div>

      {/* Bottom marquee strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-y border-white/5 bg-black/30 py-3 backdrop-blur-sm">
        <Marquee
          duration={32}
          className="font-mono text-xs uppercase tracking-[0.35em] text-text-secondary"
        >
          {marqueeItems.map((item) => (
            <span key={item} className="mx-5 flex items-center gap-5">
              <span className="text-neon-cyan/70">◆</span>
              {item}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
