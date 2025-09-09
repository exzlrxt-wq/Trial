"use client";

import { motion } from "framer-motion";
import { MouseSpotlight } from "@/components/mouse-spotlight";
import { useTheme } from "@/components/theme-provider";

export function BackgroundFX() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const pinkBlob = isDark
    ? "radial-gradient(circle at 30% 30%, rgba(236,72,153,0.35), transparent 60%)"
    : "radial-gradient(circle at 30% 30%, rgba(34,197,94,0.28), transparent 60%)"; // green glow in light mode

  const blueBlob = isDark
    ? "radial-gradient(circle at 70% 70%, rgba(59,130,246,0.30), transparent 60%)"
    : "radial-gradient(circle at 70% 70%, rgba(16,185,129,0.22), transparent 60%)"; // emerald glow in light mode

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <MouseSpotlight />
      <motion.div
        aria-hidden
        className="absolute -top-20 -left-20 h-[480px] w-[480px] rounded-full blur-3xl"
        style={{ background: pinkBlob }}
        animate={{ x: [0, 20, -10, 0], y: [0, -10, 10, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-20 -right-20 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{ background: blueBlob }}
        animate={{ x: [0, -15, 10, 0], y: [0, 15, -10, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
