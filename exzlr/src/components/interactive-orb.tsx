"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

export function InteractiveOrb() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 140, damping: 20, mass: 0.7 });
  const smoothY = useSpring(y, { stiffness: 140, damping: 20, mass: 0.7 });

  const rotate = useTransform([smoothX, smoothY], (values: number[]) => (values[0] + values[1]) * 0.06);
  const glow = useTransform([smoothX, smoothY], (values: number[]) => `0 0 40px rgba(99,102,241,${0.28 + Math.min(0.22, (Math.abs(values[0]) + Math.abs(values[1])) / 900)})`);

  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      const cx = window.innerWidth / 2;
      const cy = 300; // section center approx
      x.set((e.clientX - cx) * 0.08);
      y.set((e.clientY - cy) * 0.08);
    }
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [x, y]);

  return (
    <motion.div
      className="relative mx-auto h-[340px] w-[340px]"
      style={{ perspective: 1000 }}
    >
      <motion.div
        drag={false}
        style={{ x: smoothX, y: smoothY, rotate }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.99 }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full shadow-orb"
      >
        <motion.div
          className="h-full w-full rounded-full"
          style={{
            boxShadow: glow,
            background: "radial-gradient(35% 35% at 30% 30%, rgba(236,72,153,0.72), rgba(236,72,153,0) 70%), radial-gradient(45% 45% at 70% 70%, rgba(59,130,246,0.56), rgba(59,130,246,0) 70%), radial-gradient(circle at 50% 50%, rgba(99,102,241,0.62), rgba(24,24,27,0.60))",
            filter: "saturate(120%) blur(0.2px)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
