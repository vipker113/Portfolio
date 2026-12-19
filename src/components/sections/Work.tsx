"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { SectionTitle } from "@/components/Reveal";
import { projects, type Project } from "@/content/site";

/** Abstract artwork used until a real screenshot is added to the project. */
function Artwork({ index }: { index: number }) {
  const hue = (index * 47) % 360;
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0d1118]">
      <div
        className="absolute -left-1/4 -top-1/4 h-[120%] w-[120%] opacity-60 blur-3xl"
        style={{
          background: `radial-gradient(circle at 30% 30%, var(--mint), transparent 45%), radial-gradient(circle at 75% 70%, var(--blush), transparent 45%)`,
          filter: `hue-rotate(${hue}deg) blur(60px)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <span className="absolute bottom-4 right-6 font-script text-[10rem] font-bold leading-none text-white/10">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}

function Card({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Cards pinned underneath shrink and dim as the next one slides over them
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - index) * 0.04]);
  const brightness = useTransform(progress, [start, 1], [1, 0.45]);
  const filter = useTransform(brightness, (b) => `brightness(${b})`);

  return (
    <div className="sticky top-24 flex h-[85vh] items-start justify-center md:top-28">
      <motion.article
        style={{ scale, filter, top: index * 18 }}
        className="group relative grid h-[75vh] w-full origin-top overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b0f15] md:grid-cols-[1.1fr_1fr]"
      >
        <div className="relative order-2 flex flex-col justify-between gap-8 p-8 md:order-1 md:p-12">
          <div>
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/50">
              <span>{project.kind}</span>
              <span>{project.year}</span>
            </div>
            <h3 className="mt-6 text-3xl font-medium leading-tight md:text-5xl">{project.title}</h3>
            <p className="mt-5 max-w-md leading-relaxed text-white/65">{project.description}</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li key={s} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/75">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative order-1 h-48 overflow-hidden md:order-2 md:h-auto">
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
            {project.image ? (
              <Image src={project.image} alt={project.title} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
            ) : (
              <Artwork index={index} />
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="work" className="relative px-6 py-32 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionTitle index="02" label="Selected work" title="Things I've built" />
        <div ref={ref}>
          {projects.map((p, i) => (
            <Card key={p.title} project={p} index={i} total={projects.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
