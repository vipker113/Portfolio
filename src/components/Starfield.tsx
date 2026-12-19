// Three drifting star layers, like the old portfolio's background, done with box-shadows.
// Positions come from a seeded generator so server and client render the same markup.

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function stars(count: number, seed: number) {
  const rand = seeded(seed);
  return Array.from({ length: count }, () => {
    const x = Math.round(rand() * 2000);
    const y = Math.round(rand() * 2000);
    return `${x}px ${y}px #fff`;
  }).join(",");
}

const layers = [
  { size: 1, count: 500, duration: 150, seed: 7, opacity: 0.6 },
  { size: 2, count: 160, duration: 220, seed: 42, opacity: 0.5 },
  { size: 3, count: 60, duration: 320, seed: 1337, opacity: 0.4 },
];

export default function Starfield() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {layers.map((l) => {
        const shadow = stars(l.count, l.seed);
        const style = {
          width: l.size,
          height: l.size,
          borderRadius: "50%",
          boxShadow: shadow,
          opacity: l.opacity,
          animation: `star-drift ${l.duration}s linear infinite`,
        };
        return (
          <div key={l.seed} className="absolute left-0 top-0">
            <div style={style} />
            <div style={{ ...style, position: "absolute", top: 2000 }} />
          </div>
        );
      })}
    </div>
  );
}
