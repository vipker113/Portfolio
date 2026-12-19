"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { profile } from "@/content/site";

const ParticleOrb = dynamic(() => import("@/components/ParticleOrb"), { ssr: false });

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const orbScale = useTransform(scrollYProgress, [0, 1], [1, 1.6]);
  const orbOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative flex min-h-svh items-center overflow-hidden px-6 md:px-12">
      <motion.div
        style={{ scale: orbScale, opacity: orbOpacity }}
        className="absolute inset-0 md:left-[30%]"
      >
        {/* Fade-in lives on an inner layer so it doesn't fight the scroll-linked opacity above */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.3 }}
          className="h-full w-full"
        >
          <div className="h-full w-full opacity-40 md:opacity-100">
            <ParticleOrb />
          </div>
        </motion.div>
      </motion.div>

      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mb-6 flex items-center gap-3 text-sm uppercase tracking-[0.35em] text-white/60"
        >
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-mint" />
          Hi, I&apos;m {profile.name}
        </motion.p>

        {/* Written-out reveal: the script title wipes in left to right like a pen stroke */}
        <motion.h1
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: 2.2, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
          className="font-script text-[17vw] font-bold leading-[0.95] md:text-[9.5rem]"
        >
          <span className="text-gradient">Full-stack</span>
          <br />
          <span className="text-gradient md:ml-[0.6em]">Developer</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8, ease }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-white/70 md:text-xl"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.1, ease }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="btn-glow rounded-full px-8 py-4 font-semibold text-white shadow-[0_0_40px_-8px_var(--orchid)] transition-transform hover:scale-105"
          >
            See my work
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full border border-white/20 px-8 py-4 font-semibold transition-colors hover:border-mint hover:text-mint"
          >
            Contact me
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-white/40"
      >
        Scroll
        <span className="relative h-12 w-px overflow-hidden bg-white/15">
          <motion.span
            className="bg-gradient-brand absolute inset-x-0 top-0 h-1/2"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
