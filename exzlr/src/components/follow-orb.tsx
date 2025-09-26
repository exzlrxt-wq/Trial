"use client";

import { useEffect, useRef, useState } from "react";

export function FollowOrb() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const NUM = 3; // reduced for cleaner effect
  const px = useRef(Array.from({ length: NUM }, () => 0));
  const py = useRef(Array.from({ length: NUM }, () => 0));
  const vx = useRef(Array.from({ length: NUM }, () => 0));
  const vy = useRef(Array.from({ length: NUM }, () => 0));

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    const el = containerRef.current;
    if (!el) return;

    // Initialize positions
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
        const stiffness = 0.12 - i * 0.02; // tighter following
        const damping = 0.88 - i * 0.02; // less damping for smoother movement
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
          orb.style.transform = `translate(${px.current[i] - 12}px, ${py.current[i] - 12}px)`;
          orb.style.opacity = `${0.8 - i * 0.2}`; // fade trail effect
        }
      }
      raf = requestAnimationFrame(step);
    }

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(step);
    return () => { 
      window.removeEventListener("mousemove", onMove); 
      cancelAnimationFrame(raf); 
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div ref={containerRef} className="pointer-events-none fixed inset-0 z-[-1]">
      {Array.from({ length: NUM }).map((_, i) => (
        <div
          key={i}
          className="absolute h-6 w-6 rounded-full"
          style={{
            background: `radial-gradient(circle, rgba(99,102,241,${0.6 - i * 0.15}), rgba(236,72,153,${0.4 - i * 0.1}), transparent)`,
            filter: "blur(4px)",
            opacity: 0.8 - i * 0.2,
          }}
        />
      ))}
    </div>
  );
}
