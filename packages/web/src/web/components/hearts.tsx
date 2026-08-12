import { useEffect, useRef, useState } from "react";

interface Heart {
  id: number;
  x: number;
  y: number;
  size: number;
  hue: number;
}

/** Spawns a floating heart wherever the visitor taps or clicks. */
export function Hearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    function spawn(x: number, y: number) {
      const id = ++idRef.current;
      const heart: Heart = {
        id,
        x,
        y,
        size: 18 + Math.round(Math.random() * 16),
        hue: 335 + Math.round(Math.random() * 25),
      };
      setHearts((prev) => [...prev.slice(-18), heart]);
      window.setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== id));
      }, 1500);
    }

    function onPointerDown(event: PointerEvent) {
      spawn(event.clientX, event.clientY);
    }

    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {hearts.map((h) => (
        <svg
          key={h.id}
          className="heart-pop absolute"
          style={{ left: h.x, top: h.y, width: h.size, height: h.size }}
          viewBox="0 0 24 24"
          fill={`hsl(${h.hue} 72% 62%)`}
        >
          <path d="M12 21s-7.5-4.7-9.4-9.2C1.2 8.3 3 5 6.2 5c2 0 3.3 1.1 4.1 2.3l.9 1.3.9-1.3C12.9 6.1 14.2 5 16.2 5c3.2 0 5 3.3 3.6 6.8C19 16.3 12 21 12 21z" />
        </svg>
      ))}
    </div>
  );
}
