"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface RollingTextProps {
  words: string[];
  className?: string;
  staggerDelay?: number;
  animationDuration?: number;
  cycleDelay?: number;
  style?: React.CSSProperties;
}

export function RollingText({ 
  words, 
  className = "", 
  staggerDelay = 0.08,
  animationDuration = 0.6,
  cycleDelay = 3000,
  style
}: RollingTextProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const currentWord = useMemo(() => words[currentWordIndex], [words, currentWordIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      
      // Change word after animation completes
      setTimeout(() => {
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
        setIsAnimating(false);
      }, animationDuration * 1000 + (currentWord.length * staggerDelay * 1000));
    }, cycleDelay);

    return () => clearInterval(interval);
  }, [words.length, cycleDelay, animationDuration, staggerDelay, currentWord.length]);

  const letterComponents = useMemo(() => 
    currentWord.split("").map((letter, index) => (
      <motion.span
        key={`${currentWordIndex}-${index}`}
        className="inline-block origin-bottom"
        initial={{ y: "100%", rotateX: -90, opacity: 0 }}
        animate={{ 
          y: "0%", 
          rotateX: 0, 
          opacity: 1,
          transition: {
            duration: animationDuration,
            delay: index * staggerDelay,
            ease: [0.25, 0.46, 0.45, 0.94]
          }
        }}
        exit={{ 
          y: "-100%", 
          rotateX: 90, 
          opacity: 0,
          transition: {
            duration: animationDuration * 0.8,
            delay: index * staggerDelay * 0.5,
            ease: [0.25, 0.46, 0.45, 0.94]
          }
        }}
        style={{
          transformStyle: "preserve-3d",
          transformOrigin: "bottom center"
        }}
      >
        {letter === " " ? "\u00A0" : letter}
      </motion.span>
    )), [currentWord, currentWordIndex, animationDuration, staggerDelay]
  );

  return (
    <div className={`relative overflow-visible inline-block ${className}`} style={style}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentWordIndex}
          className="inline-block"
          style={{ 
            minHeight: "1.2em",
            minWidth: "200px"
          }}
        >
          {letterComponents}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

