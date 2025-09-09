"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {/* Top subtle loader bar */}
        <motion.div
          key={`${pathname}-bar`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          exit={{ scaleX: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-pink-500/70 via-indigo-400/80 to-cyan-400/70"
        />
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
