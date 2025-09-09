"use client";

import { useEffect, useRef, useState } from "react";

export function FollowOrb() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const NUM = 4; // slightly fewer for less intensity
  const px = useRef(Array.from({ length: NUM }, () => 0));
  const py = useRef(Array.from({ length: NUM }, () => 0));
  const vx = useRef(Array.from({ length: NUM }, () => 0));
  const vy = useRef(Array.from({ length: NUM }, () => 0));

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    const el = containerRef.current;
    if (!el) return;

    px.current = px.current.map(() => window.innerWidth / 2);
    py.current = py.current.map(() => window.innerHeight / 2);

    const children = Array.from(el.children) as HTMLElement[];
    if (!children.length) return;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;

    function onMove(e: MouseEvent) {
      tx = e.clientX;
      ty = e.clientY;
    }

    let raf = 0;
    function step() {
      for (let i = 0; i < Math.min(NUM, children.length); i++) {
        const stiffness = 0.08 - i * 0.012; // softer
        const damping = 0.86 - i * 0.02;
        const targetX = i === 0 ? tx : px.current[i - 1];
        const targetY = i === 0 ? ty : py.current[i - 1];
        vx.current[i] += (targetX - px.current[i]) * stiffness;
        vy.current[i] += (targetY - py.current[i]) * stiffness;
        vx.current[i] *= damping;
        vy.current[i] *= damping;
        px.current[i] += vx.current[i];
        py.current[i] += vy.current[i];
        const orb = children[i];
        if (orb) {
          orb.style.transform = `translate(${px.current[i] - 14}px, ${py.current[i] - 14}px)`;
        }
      }
      raf = requestAnimationFrame(step);
    }

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(step);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div ref={containerRef} className="pointer-events-none fixed inset-0 z-[-1]">
      {Array.from({ length: NUM }).map((_, i) => (
        <div
          key={i}
          className="absolute h-7 w-7 rounded-full"
          style={{
            background:
              i % 2 === 0
                ? `radial-gradient(40% 40% at 30% 30%, var(--trail-pink), rgba(0,0,0,0) 70%), var(--trail-indigo)`
                : `radial-gradient(40% 40% at 70% 70%, var(--trail-blue), rgba(0,0,0,0) 70%), var(--trail-indigo)`,
            filter: "blur(6px)",
          }}
        />
      ))}
    </div>
  );
}
