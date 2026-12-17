import { motion } from "framer-motion";
import { MapPin, Mail, Linkedin, Award, ArrowRight } from "lucide-react";
import { Reveal } from "./Motion";
import { PROFILE } from "../data/portfolio";

export const AboutMe = ({ onOpenCredential }) => {
  return (
    <section id="about" className="relative scroll-mt-20 py-10 sm:py-14">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-center">
          <Reveal>
            <div>
              <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#67D7FF]">05 / About Me</span>
              <h2 className="mt-5 font-display font-light tracking-tight text-4xl sm:text-6xl text-[#F3F7FA]">
                The Engineer Behind the Work
              </h2>
              <p className="mt-6 text-[#C7D2DB] text-base sm:text-lg leading-relaxed">
                I build, test, and refine real hardware — fixtures, tooling, cobots, and prototypes. At Watkins
                Wellness I work where mechanical design meets the shop floor, turning manual, inconsistent
                processes into repeatable, manufacturable systems.
              </p>
              <p className="mt-4 text-[#9AA8B3] text-base leading-relaxed">
                I am finishing my B.S. in Mechanical Engineering at Florida International University and moving to
                Miami in January 2027. I am looking for mechanical design, product development, and robotics work
                where I can own a part from SolidWorks through prototype, testing, and production release.
              </p>
              <p className="mt-4 text-[#9AA8B3] text-base leading-relaxed">
                A faster robot does not fix a variable process. That lesson from my cobot welding project is how I
                approach design: control the fixture, the part presentation, and the tool position first, then let
                the automation do its job consistently.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <figure className="overflow-hidden rounded-xl border border-[#67D7FF]/20 bg-[#11171D]">
              <img
                src="/credentials/fanuc-academy/IMG_5421.webp"
                alt="Carlos Sibaja at FANUC Academy"
                className="h-[400px] sm:h-[480px] w-full object-cover object-[50%_72%]"
              />
              <figcaption className="px-5 py-4 text-[#9AA8B3] text-xs leading-relaxed border-t border-white/5">
                Carlos Sibaja at FANUC Academy, HandlingTool Operation &amp; Programming, May 2026.
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Credentials / Engineering Archive */}
        <div className="mt-16">
          <Reveal>
            <div className="flex items-center gap-3 mb-8">
              <Award size={18} className="text-[#67D7FF]" />
              <h3 className="font-display font-light text-2xl sm:text-3xl text-[#F3F7FA] tracking-tight">
                Credentials &amp; Engineering Archive
              </h3>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* FANUC Academy — real credential experience (opens floating modal) */}
            <motion.button
              type="button"
              onClick={onOpenCredential}
              data-testid="credential-fanuc-academy-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="group text-left rounded-xl border border-[#67D7FF]/25 bg-[#151C22] overflow-hidden hover:border-[#67D7FF]/50 transition-colors duration-300 flex flex-col sm:col-span-2 lg:col-span-1"
            >
              <div className="relative w-full aspect-[4/3] grid place-items-center bg-[#f4f1ec] p-3">
                <img
                  src="/credentials/fanuc-academy/certificate.webp"
                  alt="FANUC Certificate of Completion — HandlingTool Operation & Programming, Carlos Sibaja"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="p-5 border-t border-white/5 flex flex-col flex-1">
                <h4 className="font-display text-[#F3F7FA] text-sm sm:text-base leading-snug">
                  FANUC HandlingTool Operation &amp; Programming
                </h4>
                <p className="mt-1.5 text-[#9AA8B3] text-xs">FANUC Academy</p>
                <p className="text-[#9AA8B3] text-xs">Rochester Hills, Michigan · May 2026</p>
                <p className="mt-2 text-[#9AA8B3] text-xs leading-relaxed">4-Day Industrial Robot Programming Course</p>
                <span className="mt-auto pt-4 inline-flex items-center gap-2 text-[#67D7FF] text-sm">
                  View Academy Experience
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
                </span>
              </div>
            </motion.button>
          </div>
        </div>

        {/* Contact area */}
        <Reveal>
          <div className="mt-14 grid sm:grid-cols-2 gap-6">
            <div className="rounded-xl border border-white/8 bg-[#11171D] p-7">
              <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#9AA8B3]">Focused On</span>
              <p className="mt-3 text-[#F3F7FA] text-base leading-relaxed">
                Targeting mechanical design, product development, robotics, and automation roles where hands-on
                engineering and practical manufacturing meet.
              </p>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#11171D] p-7 flex flex-col gap-4">
              <div className="flex items-center gap-3 text-[#9AA8B3] text-sm">
                <MapPin size={16} className="text-[#67D7FF] shrink-0" />
                Miami, FL · From January 2027
              </div>
              <a
                href="mailto:carlossibaja18@gmail.com"
                data-testid="about-email"
                className="flex items-center gap-3 text-[#F3F7FA] text-sm hover:text-[#67D7FF] transition-colors"
              >
                <Mail size={16} className="text-[#67D7FF] shrink-0" />
                carlossibaja18@gmail.com
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="about-linkedin"
                className="flex items-center gap-3 text-[#F3F7FA] text-sm hover:text-[#67D7FF] transition-colors"
              >
                <Linkedin size={16} className="text-[#67D7FF] shrink-0" />
                linkedin.com/in/carlos-sibaja-enginnering
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
