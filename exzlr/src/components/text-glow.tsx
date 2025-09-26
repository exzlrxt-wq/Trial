"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface TextGlowProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  glowIntensity?: number;
}

export function TextGlow({ 
  children, 
  className = "", 
  glowColor = "rgba(255, 255, 255, 0.8)",
  glowIntensity = 1
}: TextGlowProps) {
  return (
    <motion.div
      className={`relative inline-block ${className}`}
      whileHover={{ 
        textShadow: `0 0 20px ${glowColor}`,
        scale: 1.02
      }}
      transition={{ 
        duration: 0.2,
        ease: "easeOut"
      }}
    >
      {children}
    </motion.div>
  );
}
