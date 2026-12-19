"use client";

import { motion, type HTMLMotionProps } from "motion/react";

type Props = HTMLMotionProps<"div"> & { delay?: number; y?: number };

/** Fades and lifts its children in once they scroll into view. */
export default function Reveal({ delay = 0, y = 40, children, ...rest }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** A section heading in the signature script gradient, with a small numbered label. */
export function SectionTitle({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <div className="mb-14 md:mb-20">
      <Reveal className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/50">
        <span className="text-mint">{index}</span>
        <span className="h-px w-10 bg-white/20" />
        {label}
      </Reveal>
      <motion.h2
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        whileInView={{ clipPath: "inset(0 0% 0 0)" }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
        className="font-script text-6xl font-bold leading-tight md:text-8xl"
      >
        <span className="text-gradient">{title}</span>
      </motion.h2>
    </div>
  );
}
