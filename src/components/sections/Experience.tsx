"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import Reveal, { SectionTitle } from "@/components/Reveal";
import { experience } from "@/content/site";

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.5"] });

  return (
    <section id="experience" className="relative px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto max-w-6xl">
        <SectionTitle index="03" label="Experience" title="The journey" />

        <ol ref={ref} className="relative ml-2 md:ml-24">
          {/* The line draws itself as you scroll */}
          <span className="absolute left-0 top-0 h-full w-px bg-white/10" />
          <motion.span
            style={{ scaleY: scrollYProgress }}
            className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-mint to-blush"
          />
          {experience.map((e, i) => (
            <li key={e.company} className="relative pb-20 pl-10 last:pb-0 md:pl-16">
              <span className="absolute -left-[5px] top-2 h-[11px] w-[11px] rounded-full border-2 border-mint bg-ink" />
              <Reveal delay={i * 0.05}>
                <p className="text-sm uppercase tracking-[0.25em] text-white/50">
                  {e.period}
                </p>
                <h3 className="mt-2 text-3xl font-medium md:text-4xl">{e.role}</h3>
                <p className="mt-1 font-script text-3xl">
                  <span className="text-gradient">{e.company}</span>
                </p>
                <ul className="mt-5 max-w-2xl space-y-2 text-white/65">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed">
                      <span className="mt-2.5 h-1 w-3 shrink-0 bg-white/30" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
