"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Reveal from "@/components/Reveal";
import { profile } from "@/content/site";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.75, 1]);
  const x = useTransform(scrollYProgress, [0, 1], ["-20%", "0%"]);

  return (
    <section ref={ref} id="contact" className="relative overflow-hidden px-6 pb-10 pt-32 md:px-12 md:pt-48">
      <div className="mx-auto max-w-6xl text-center">
        <Reveal className="text-xs uppercase tracking-[0.3em] text-white/50">
          <span className="text-mint">04</span> — Contact
        </Reveal>

        <motion.h2 style={{ scale }} className="mt-8 font-script text-[16vw] font-bold leading-[0.95] md:text-[11rem]">
          <span className="text-gradient">Let&apos;s build</span>
          <br />
          <span className="text-gradient">something</span>
        </motion.h2>

        <Reveal delay={0.2} className="mx-auto mt-10 max-w-lg text-lg text-white/65">
          Have a product in mind, or need an extra pair of hands on web, mobile or desktop? I usually reply within a day.
        </Reveal>

        <Reveal delay={0.3} className="mt-12 flex flex-col items-center gap-6">
          <a
            href={`mailto:${profile.email}`}
            className="btn-glow rounded-full px-10 py-5 text-lg font-semibold text-white shadow-[0_0_60px_-10px_var(--orchid)] transition-transform hover:scale-105"
          >
            {profile.email}
          </a>
          <div className="flex gap-8 text-sm text-white/60">
            <a href={profile.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-mint">
              GitHub ↗
            </a>
            <span>{profile.location}</span>
          </div>
        </Reveal>
      </div>

      <motion.p
        aria-hidden
        style={{ x }}
        className="pointer-events-none mt-32 whitespace-nowrap text-[18vw] font-bold uppercase leading-none tracking-tighter text-white/[0.04]"
      >
        {profile.name} · {profile.role}
      </motion.p>

      <footer className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row">
        <span>© 2026 {profile.name}</span>
        <span>Built with Next.js, Three.js and Motion</span>
      </footer>
    </section>
  );
}
