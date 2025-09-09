"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/theme-provider";

export function MouseSpotlight() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    function onMove(e: MouseEvent) {
      const rect = document.body.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--mx", `${x}%`);
      el.style.setProperty("--my", `${y}%`);
    }
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        background: isDark
          ? "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(139,92,246,0.12), transparent 40%)"
          : "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(6,182,212,0.10), transparent 40%)",
      }}
    />
  );
}
