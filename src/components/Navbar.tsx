"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/#home", section: "home" },
  { name: "About", href: "/#about", section: "about" },
  { name: "Skills", href: "/#skills", section: "skills" },
  { name: "Projects", href: "/#projects", section: "projects" },
  { name: "Services", href: "/services", section: "services" },
  { name: "Education", href: "/#education", section: "education" },
  { name: "Contact", href: "/#contact", section: "contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    const updateSectionFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        setActiveSection(hash);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("hashchange", updateSectionFromHash);

    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -55% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => {
      observer.observe(section);
    });

    updateSectionFromHash();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", updateSectionFromHash);
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "glassmorphism py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <Link
              href="/#home"
              className="text-3xl font-bold text-foreground neon-text-cyan flex items-center"
            >
              <img className="w-10 h-10" src="favicon.ico" alt="A" />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.section;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`group relative py-1 font-medium transition-colors duration-300 ${
                    isActive
                      ? "text-neon-cyan"
                      : "text-text-secondary hover:text-neon-cyan"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -left-3.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-neon-cyan shadow-[0_0_8px_#00ffff]"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className={isActive ? "neon-text-cyan" : ""}>{link.name}</span>
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gradient-to-r from-neon-cyan to-neon-purple transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/#contact"
              className="whitespace-nowrap rounded-full bg-neon-cyan px-4 py-2 font-semibold text-black transition-all duration-300 neon-glow-cyan-hover"
            >
              Contact Us
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground hover:text-neon-cyan focus:outline-none"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="mt-2 overflow-hidden rounded-b-xl border border-white/10 bg-[#0d0d0d]/95 shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-md lg:hidden"
          >
            <div className="space-y-2 px-4 pb-4 pt-2">
              {navLinks.map((link, index) => {
                const isActive = activeSection === link.section;
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index, duration: 0.25 }}
                    className={`block px-3 py-2 text-base font-medium transition-colors ${
                      isActive
                        ? "border-l-4 border-neon-cyan bg-white/5 pl-2 text-neon-cyan neon-text-cyan"
                        : "text-text-secondary hover:text-neon-cyan hover:neon-text-cyan"
                    }`}
                  >
                    {link.name}
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
