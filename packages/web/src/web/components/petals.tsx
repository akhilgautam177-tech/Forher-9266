import { useMemo } from "react";

const COLORS = ["#f7a8bd", "#f6c1a8", "#f4d0d8", "#eeb0c4", "#f8d9a8"];

interface Petal {
  left: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
  opacity: number;
}

/** Fixed layer of rose petals drifting down behind the content. */
export function Petals({ count = 26 }: { count?: number }) {
  const petals = useMemo<Petal[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: (i * 97) % 100,
        size: 9 + ((i * 13) % 12),
        duration: 13 + ((i * 7) % 12),
        delay: -((i * 3.4) % 18),
        color: COLORS[i % COLORS.length] as string,
        opacity: 0.45 + ((i * 11) % 40) / 100,
      })),
    [count],
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 1.35,
            background: p.color,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
