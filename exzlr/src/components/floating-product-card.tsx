"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { TiltCard } from "@/components/tilt-card";
import { ImageMaskedText } from "@/components/image-masked-text";

interface FloatingProductCardProps {
  productName: string;
  productIcon: React.ComponentType<{ className?: string }>;
  href?: string;
  className?: string;
}

export function FloatingProductCard({ 
  productName, 
  productIcon: Icon, 
  href = "#",
  className = "" 
}: FloatingProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className={`relative ${className}`}
    >
      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, 2, -2, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <TiltCard 
          className="grad-border rounded-2xl border border-white/20 bg-gradient-to-br from-neutral-900/80 to-neutral-800/60 backdrop-blur-xl p-8 shadow-2xl cursor-pointer hover:shadow-violet-500/20 transition-all duration-300" 
          intensity={20}
        >
          <Link href={href} className="block group">
            <div className="relative">
              {/* Glowing background effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand.violet/20 via-brand.pink/10 to-brand.violet/20 rounded-xl blur-xl opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
              
              {/* Content */}
              <div className="relative z-10 text-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="mb-4"
                >
                  <Icon className="h-12 w-12 text-brand.violet mx-auto group-hover:text-brand.pink transition-colors duration-300" />
                </motion.div>
                
                <h3 className="text-xl font-semibold mb-2 group-hover:text-brand.violet transition-colors duration-300">
                  <ImageMaskedText
                    text={productName}
                    imageSrc="/mask2.png"
                    className="inline-block"
                    textClassName="text-xl font-semibold"
                  />
                </h3>
                
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="flex items-center justify-center gap-2 text-sm text-neutral-400 group-hover:text-neutral-300 transition-colors duration-300"
                >
                  <span>Learn More</span>
                  <motion.div
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </Link>
        </TiltCard>
      </motion.div>
      
      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-brand.violet/40 rounded-full"
            style={{
              left: `${20 + i * 30}%`,
              top: `${30 + i * 20}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
