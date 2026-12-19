import { skills } from "@/content/site";

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <ul
        className="animate-marquee flex shrink-0 items-center gap-10 pr-10"
        style={{ animationDirection: reverse ? "reverse" : "normal" }}
      >
        {doubled.map((s, i) => (
          <li key={i} className="flex items-center gap-10 whitespace-nowrap text-4xl font-semibold uppercase tracking-tight text-white/15 md:text-6xl">
            <span className="transition-colors hover:text-white">{s}</span>
            <span className="font-script text-3xl normal-case text-gradient md:text-5xl">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SkillMarquee() {
  const half = Math.ceil(skills.length / 2);
  return (
    <section aria-label="Skills" className="space-y-6 py-16">
      <Row items={skills.slice(0, half)} />
      <Row items={skills.slice(half)} reverse />
    </section>
  );
}
