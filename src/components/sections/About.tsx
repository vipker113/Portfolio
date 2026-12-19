"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Reveal, { SectionTitle } from "@/components/Reveal";
import { pillars, profile } from "@/content/site";

const statement =
  "I turn ideas into products people enjoy using. Clean, typed code underneath, smooth motion on top, and I own the whole flow from planning to launch.";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  );
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = statement.split(" ");

  return (
    <section id="about" className="relative px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto max-w-6xl">
        <SectionTitle index="01" label="About" title="Hello there" />

        <div className="grid items-center gap-16 md:grid-cols-[auto_1fr]">
          <Reveal className="relative mx-auto w-56 md:w-72">
            <div className="bg-gradient-brand absolute -inset-1.5 animate-[spin_8s_linear_infinite] rounded-full opacity-80 blur-[2px]" />
            <div className="relative overflow-hidden rounded-full border-4 border-ink">
              <Image src="/images/avatar.jpg" alt={profile.name} width={800} height={800} className="aspect-square object-cover" priority={false} />
            </div>
          </Reveal>

          {/* Scroll-linked reading: each word lights up as you scroll past */}
          <p ref={ref} className="text-3xl font-light leading-snug md:text-5xl">
            {words.map((w, i) => (
              <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
          </p>
        </div>

        <div className="mt-28 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1} className="group relative bg-ink p-8 transition-colors hover:bg-[#0f141c]">
              <span className="text-xs text-white/40">0{i + 1}</span>
              <h3 className="mt-6 text-2xl font-medium transition-colors group-hover:text-mint">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{p.text}</p>
              <span className="bg-gradient-brand absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
