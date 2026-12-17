import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Linkedin, Mail, FileText } from "lucide-react";
import { PROJECTS } from "../data/portfolio";
import { HeroRobot } from "./HeroRobot";
import { scrollToId } from "./SmoothScroll";

export const Hero = ({ onOpenProject }) => {
  const featured = PROJECTS.find((p) => p.featured);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  const open = () => featured && onOpenProject?.(featured);

  return (
    <section id="home" className="relative flex flex-col items-center overflow-hidden pt-24 pb-10">
      <div className="absolute inset-0 grid-lines opacity-[0.18]" />
      <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] rounded-full bg-[#67D7FF]/[0.07] blur-[150px] pointer-events-none" />

      {/* Top-center identity */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative text-center z-[2] mt-2 sm:mt-4"
      >
        <h1 className="font-display font-light tracking-tight text-4xl sm:text-6xl lg:text-7xl text-[#F3F7FA] leading-none">
          Carlos Sibaja
        </h1>
        <p className="mt-3 font-mono text-[11px] sm:text-xs tracking-[0.35em] uppercase text-[#67D7FF] pl-[0.35em]">
          Mechanical Design · Manufacturing Engineer
        </p>
        <p className="mt-4 mx-auto max-w-2xl px-2 text-[#C7D2DB] text-sm sm:text-base leading-relaxed">
          FIU mechanical engineering student building in SolidWorks — DFM, prototyping, and automation
          tooling that survives the shop floor. Based in Miami from January 2027.
        </p>
        <p className="mt-2 mx-auto max-w-2xl px-2 text-[#9AA8B3] text-xs sm:text-sm leading-relaxed">
          Seeking mechanical design, product development, and robotics roles in South Florida or remote.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 px-2">
          <a href="https://www.linkedin.com/in/carlos-sibaja-enginnering" target="_blank" rel="noopener noreferrer" data-testid="hero-linkedin" className="inline-flex items-center gap-2 rounded-full border border-[#67D7FF]/40 px-4 py-2 text-xs tracking-[0.12em] uppercase text-[#F3F7FA] hover:border-[#67D7FF] hover:text-[#67D7FF] transition-colors">
            <Linkedin size={14} className="text-[#67D7FF]" /> LinkedIn
          </a>
          <a href="mailto:carlossibaja18@gmail.com" data-testid="hero-contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs tracking-[0.12em] uppercase text-[#F3F7FA] hover:border-[#67D7FF]/60 hover:text-[#67D7FF] transition-colors">
            <Mail size={14} className="text-[#67D7FF]" /> Contact
          </a>
          <a href="/resume/carlos-sibaja-resume.jpg" target="_blank" rel="noopener noreferrer" data-testid="hero-resume" className="inline-flex items-center gap-2 rounded-full bg-[#67D7FF] px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#080A0D] hover:bg-[#A4EAFF] transition-colors">
            <FileText size={14} /> Resume
          </a>
        </div>
      </motion.div>

      {/* Center interactive 3D robot */}
      <div className="relative z-[2] flex-1 w-full flex flex-col items-center justify-center gap-4 mt-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-[86vw] max-w-[440px] h-[28vh] min-h-[210px] sm:h-[32vh] cursor-pointer"
          onClick={open}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && open()}
          data-testid="hero-featured-card"
          aria-label={`Open case study: ${featured?.title}`}
        >
          <HeroRobot />
          {/* featured tag */}
          <span className="pointer-events-none absolute top-2 left-2 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#67D7FF]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9AA8B3]">Featured · FAIRINO FR3-WMS</span>
          </span>
        </motion.div>

        {/* Featured label */}
        <motion.button
          onClick={open}
          data-testid="hero-featured-chip"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="group text-center"
        >
          <span className="font-mono text-[10px] tracking-[0.32em] uppercase text-[#67D7FF]">Featured Project</span>
          <span className="mt-2 flex items-center justify-center gap-2 text-[#F3F7FA] text-lg sm:text-xl font-display tracking-tight">
            {featured?.title}
            <ArrowRight size={18} className="text-[#67D7FF] group-hover:translate-x-1 transition-transform duration-200" />
          </span>
          <span className="mt-1.5 block text-[#9AA8B3] text-xs sm:text-sm">
            2026 · Mechanical Design · Tooling · Automation
          </span>
        </motion.button>
      </div>

      {/* scroll cue */}
      <button
        onClick={() => scrollToId("projects")}
        className="relative z-[2] mt-4 hidden sm:flex flex-col items-center gap-2 text-[#9AA8B3] hover:text-[#67D7FF] transition-colors"
        aria-label="Scroll to projects"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <motion.span
          animate={reduced ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-px bg-gradient-to-b from-[#67D7FF] to-transparent"
        />
      </button>
    </section>
  );
};
