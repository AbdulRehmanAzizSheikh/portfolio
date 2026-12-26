"use client";

import { motion } from "framer-motion";
import { User, MapPin, Mail, Phone, Code2, BriefcaseBusiness, Sparkles } from "lucide-react";

export default function About() {
  const strengths = [
    "AI-assisted development",
    "Rapid 0-to-1 prototyping",
    "Full-stack engineering",
    "API & database design",
    "Production refinement",
    "Mobile app development",
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.35em] text-neon-cyan">
            Background &amp; Approach
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="neon-text-purple">Me</span>
          </h2>
          <div className="mx-auto h-px w-24 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-cyan"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Profile Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-5 lg:col-span-4"
          >
            <div className="glassmorphism relative overflow-hidden rounded-3xl border border-white/10 p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.35)] transition-colors duration-500 group hover:border-neon-purple/40">
              <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-neon-purple/10 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-neon-cyan/10 blur-3xl" />
              <div className="relative z-10 flex flex-col space-y-6 h-full">
                <div className="relative mx-auto h-32 w-32">
                  <div className="absolute -inset-3 animate-pulse rounded-full bg-gradient-to-tr from-neon-purple/30 to-neon-cyan/30 blur-xl" />
                  <div className="absolute -inset-1.5 animate-spin-slow rounded-full border border-dashed border-neon-purple/50" />
                  <div className="relative h-full w-full rounded-full bg-gradient-to-tr from-neon-purple to-neon-cyan p-1 shadow-[0_0_20px_#A855F7]">
                    <img
                      src="/profile.jpg"
                      className="h-full w-full rounded-full object-cover text-foreground"
                      alt="Profile"
                    />
                  </div>
                  <span className="absolute -bottom-1 -right-1 flex items-center gap-1.5 rounded-full border border-neon-cyan/40 bg-[#0a0a0a]/95 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-neon-cyan">
                    <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan shadow-[0_0_8px_#00ffff]" />
                    Available
                  </span>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-text-secondary">
                    <User className="h-5 w-5 text-neon-purple" />
                    <span className="font-medium text-foreground">
                      Abdul Rehman Aziz Sheikh
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 text-text-secondary">
                    <Code2 className="h-5 w-5 text-neon-cyan" />
                    <span>Full-Stack &amp; AI-Native Developer</span>
                  </div>
                  <div className="flex items-center space-x-3 text-text-secondary">
                    <MapPin className="h-5 w-5 text-neon-purple" />
                    <span>Karachi, Pakistan</span>
                  </div>
                  <a href="mailto:mail.abdulrehmanaziz@gmail.com" className="flex items-center space-x-3 text-text-secondary transition-colors hover:text-neon-cyan">
                    <Mail className="h-5 w-5 shrink-0 text-neon-cyan" />
                    <span className="break-all">mail.abdulrehmanaziz@gmail.com</span>
                  </a>
                  <a href="tel:+923181272010" className="flex items-center space-x-3 text-text-secondary transition-colors hover:text-neon-purple">
                    <Phone className="h-5 w-5 shrink-0 text-neon-purple" />
                    <span>+92 318-127-2010</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio and Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-7 lg:col-span-8 flex flex-col justify-center"
          >
            <div className="space-y-7">
              <div className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-neon-purple/30 bg-neon-purple/10 text-neon-purple">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-neon-purple">
                    What I build
                  </p>
                </div>
                <p className="text-base leading-8 text-text-secondary sm:text-lg">
                  I&apos;m a <span className="font-semibold text-foreground">Full-Stack &amp; AI-Native Developer</span> with 1–2 years of experience building end-to-end web apps and SaaS platforms using Next.js, React, Node.js, and modern databases.
                </p>
                <p className="mt-4 text-base leading-8 text-text-secondary sm:text-lg">
                  I use AI-assisted workflows to move quickly from idea to working prototype, then apply strong engineering fundamentals to refine, secure, and optimize the product for production.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-neon-cyan/15 bg-neon-cyan/[0.035] p-4">
                  <BriefcaseBusiness className="mb-3 h-5 w-5 text-neon-cyan" />
                  <p className="text-xs uppercase tracking-widest text-text-secondary">Experience</p>
                  <p className="mt-1 font-semibold text-foreground">1–2 Years</p>
                </div>
                <div className="rounded-2xl border border-neon-purple/15 bg-neon-purple/[0.035] p-4">
                  <Code2 className="mb-3 h-5 w-5 text-neon-purple" />
                  <p className="text-xs uppercase tracking-widest text-text-secondary">Primary Stack</p>
                  <p className="mt-1 font-semibold text-foreground">MERN + Next.js</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                  <MapPin className="mb-3 h-5 w-5 text-neon-cyan" />
                  <p className="text-xs uppercase tracking-widest text-text-secondary">Based in</p>
                  <p className="mt-1 font-semibold text-foreground">Karachi, Pakistan</p>
                </div>
              </div>

              <div className="pt-6 border-t border-white/5 mt-6">
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  Core Strengths
                </h3>
                <motion.div
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="flex flex-wrap gap-3"
                >
                  {strengths.map((skill, index) => (
                    <motion.span
                      key={index}
                      variants={{
                        hidden: { opacity: 0, y: 12, scale: 0.9 },
                        show: {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: { duration: 0.35 },
                        },
                      }}
                      whileHover={{ scale: 1.06, y: -2 }}
                      className="px-4 py-2 rounded-full border border-neon-purple/50 bg-neon-purple/5 text-sm font-medium text-text-secondary hover:text-foreground hover:border-neon-purple hover:shadow-[0_0_10px_#A855F7] transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
