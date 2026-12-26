import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import ServicesPreview from "@/components/ServicesPreview";
import Education from "@/components/Education";
import WorkProcess from "@/components/WorkProcess";
import Contact from "@/components/Contact";
import ServicesBackground3D from "@/components/ServicesBackground3D";
import Marquee from "@/components/animations/Marquee";
import CodeTrafficScene from "@/components/animations/CodeTrafficScene";

export default function Home() {
  return (
    <main
      style={{ overflowX: "hidden" }}
      className="flex min-h-screen flex-col selection:bg-neon-cyan/30 selection:text-white"
    >
      {/* 3D cursor-tracking background — poore homepage par */}
      <ServicesBackground3D />
      {/* Reference-inspired film grain over the site */}
      <div aria-hidden="true" className="film-grain" />
      <Navbar />
      <Hero key="hero-v1" />
      <About />
      <Skills />
      <Projects />
      <ServicesPreview />
      <Education />
      <WorkProcess />
      <Contact />
      <CodeTrafficScene />

      {/* Footer marquee */}
      <Marquee duration={34} className="mt-20 border-y border-white/5 py-6">
        {["Abdul Rehman", "Full Stack Developer", "MERN Stack", "Next.js", "React", "Node.js"].map((item, i) => (
          <span
            key={item}
            className="mx-6 flex items-center gap-6 text-4xl font-black uppercase tracking-tight md:text-6xl"
          >
            <span className={i % 2 === 0 ? "neon-text-cyan" : "text-stroke"}>{item}</span>
            <img
              src="/logo.png"
              alt=""
              width={40}
              height={40}
              className="h-8 w-8 object-contain opacity-70 md:h-10 md:w-10"
            />
          </span>
        ))}
      </Marquee>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-white/5 relative z-10">
        <p className="text-text-secondary text-sm">
          Built with Next.js, Tailwind CSS & Framer Motion.
          <br />
          &copy; {new Date().getFullYear()} Abdul Rehman Aziz Sheikh. All rights
          reserved.
        </p>
      </footer>
    </main>
  );
}
