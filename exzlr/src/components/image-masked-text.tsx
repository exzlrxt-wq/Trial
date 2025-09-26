"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface ImageMaskedTextProps {
  text: string;
  imageSrc: string;
  className?: string;
  imageClassName?: string;
  textClassName?: string;
}

export function ImageMaskedText({ 
  text, 
  imageSrc, 
  className = "",
  imageClassName = "",
  textClassName = ""
}: ImageMaskedTextProps) {
  return (
    <span
      className={`relative inline-block ${className}`}
      style={{
        backgroundImage: `url(${imageSrc})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        filter: "brightness(1.2) contrast(1.1)",
      }}
    >
      <span className={`font-semibold ${textClassName}`}>
        {text}
      </span>
    </span>
  );
}

// Alternative version with more advanced masking effects
export function AdvancedImageMaskedText({ 
  text, 
  imageSrc, 
  className = "",
  imageClassName = "",
  textClassName = ""
}: ImageMaskedTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y, scale, opacity }}
        className={`absolute inset-0 ${imageClassName}`}
      >
        <img
          src={imageSrc}
          alt=""
          className="w-full h-full object-cover"
          style={{
            filter: "brightness(0.7) contrast(1.3) saturate(1.2)",
          }}
        />
      </motion.div>

      {/* Multiple Text Layers for Enhanced Effect */}
      <div className="relative z-10">
        {/* Shadow/Outline Layer */}
        <h1
          className={`font-bold text-6xl sm:text-7xl md:text-8xl lg:text-9xl absolute inset-0 ${textClassName}`}
          style={{
            color: "rgba(0, 0, 0, 0.8)",
            textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)",
            filter: "blur(1px)",
          }}
        >
          {text}
        </h1>

        {/* Main Masked Text */}
        <h1
          className={`font-bold text-6xl sm:text-7xl md:text-8xl lg:text-9xl relative ${textClassName}`}
          style={{
            backgroundImage: `url(${imageSrc})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "brightness(1.3) contrast(1.2) saturate(1.1)",
          }}
        >
          {text}
        </h1>

        {/* Highlight Layer */}
        <h1
          className={`font-bold text-6xl sm:text-7xl md:text-8xl lg:text-9xl absolute inset-0 ${textClassName}`}
          style={{
            backgroundImage: `url(${imageSrc})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "brightness(1.5) contrast(1.4)",
            opacity: 0.6,
            mixBlendMode: "overlay",
          }}
        >
          {text}
        </h1>
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />
    </div>
  );
}
