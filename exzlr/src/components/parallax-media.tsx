"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { TiltCard } from "./tilt-card";

interface ParallaxMediaProps {
  images: string[];
  className?: string;
}

export function ParallaxMedia({ images, className = "" }: ParallaxMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Create different parallax speeds for each image - more subtle
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  const transforms = [y1, y2, y3];

  // Define different layouts for each image
  const layouts = [
    {
      position: "left",
      size: "medium",
      width: "w-3/4",
      height: "h-[65vh]",
      justify: "justify-start",
      align: "items-center",
      padding: "pl-12",
      tiltIntensity: 15
    },
    {
      position: "center", 
      size: "large",
      width: "w-4/5",
      height: "h-[70vh]",
      justify: "justify-center",
      align: "items-center",
      padding: "p-8",
      tiltIntensity: 25
    },
    {
      position: "right",
      size: "small",
      width: "w-1/2",
      height: "h-[50vh]",
      justify: "justify-end",
      align: "items-center",
      padding: "pr-8",
      tiltIntensity: 20
    }
  ];

  return (
    <div ref={containerRef} className={`relative py-16 ${className}`}>
      {images.map((image, index) => {
        const layout = layouts[index];
        
        return (
          <motion.div
            key={index}
            style={{ y: transforms[index] }}
            className="sticky top-0 h-screen flex items-center justify-center overflow-hidden mb-16"
          >
            <div className="container-lux">
              <div className={`flex ${layout.justify} ${layout.align}`}>
                <TiltCard
                  className={`relative ${layout.width} ${layout.height} rounded-2xl overflow-hidden shadow-2xl`}
                  intensity={layout.tiltIntensity}
                >
                  <motion.div
                    className="w-full h-full"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                  {/* Image with scale effect */}
                  <motion.img
                    src={image}
                    alt={`Parallax image ${index + 1}`}
                    className="w-full h-full object-cover"
                    initial={{ scale: 1.1 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                  />

                  {/* Masked overlay effect using mask2.png */}
                  <div 
                    className="absolute inset-0 z-10"
                    style={{
                      backgroundImage: "url('/mask2.png')",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      mixBlendMode: "overlay",
                      opacity: 0.3,
                    }}
                  />

                  {/* Enhanced background gradient overlay for better text visibility */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/70 z-20" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 z-20" />
                  
                  {/* Content overlay */}
                  <div className={`absolute inset-0 flex ${layout.justify} ${layout.align} z-30 ${layout.padding}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="text-white max-w-md relative"
                    >
                      {/* Subtle backdrop for text readability */}
                      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm rounded-lg -m-4" />
                      <div className="relative z-10 p-4">
                      {/* Enhanced Text with better visibility */}
                      <h2 
                        className={`font-bold mb-4 text-white ${
                          layout.size === 'large' ? 'text-4xl md:text-6xl' :
                          layout.size === 'medium' ? 'text-3xl md:text-5xl' :
                          'text-2xl md:text-4xl'
                        }`}
                        style={{
                          textShadow: "2px 2px 8px rgba(0, 0, 0, 0.8), 0 0 20px rgba(255, 255, 255, 0.3)",
                        }}
                      >
                        {index === 0 && "AI-Powered"}
                        {index === 1 && "Cloud Native"}
                        {index === 2 && "Enterprise Ready"}
                      </h2>
                      <p className={`text-white leading-relaxed mb-4 ${
                        layout.size === 'large' ? 'text-lg md:text-xl' :
                        layout.size === 'medium' ? 'text-base md:text-lg' :
                        'text-sm md:text-base'
                      }`}
                      style={{
                        textShadow: "1px 1px 4px rgba(0, 0, 0, 0.8)",
                      }}>
                        {index === 0 && "Revolutionary AI workflows that automate complex business processes and accelerate innovation"}
                        {index === 1 && "Scalable cloud infrastructure designed for modern applications with zero-downtime deployments"}
                        {index === 2 && "Enterprise-grade security and compliance built-in, ready for mission-critical operations"}
                      </p>
                      
                      {/* Additional masked text element */}
                      <div 
                        className={`font-semibold ${
                          layout.size === 'large' ? 'text-2xl md:text-3xl' :
                          layout.size === 'medium' ? 'text-xl md:text-2xl' :
                          'text-lg md:text-xl'
                        }`}
                        style={{
                          backgroundImage: "url('/mask2.png')",
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                          backgroundClip: "text",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          filter: "brightness(1.5) contrast(1.3) saturate(1.2)",
                          textShadow: "0 0 10px rgba(255, 255, 255, 0.5)",
                        }}
                      >
                        {index === 0 && "Intelligent Automation"}
                        {index === 1 && "Seamless Scaling"}
                        {index === 2 && "Trusted Platform"}
                      </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Decorative elements with mask2.png */}
                  <div 
                    className={`absolute w-16 h-16 rounded-full z-15 ${
                      layout.position === 'left' ? 'top-4 right-4' :
                      layout.position === 'center' ? 'top-6 left-6' :
                      'bottom-4 left-4'
                    }`}
                    style={{
                      backgroundImage: "url('/mask2.png')",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      opacity: 0.2,
                      mixBlendMode: "screen",
                    }}
                  />
                  <div 
                    className={`absolute w-12 h-12 rounded-full z-15 ${
                      layout.position === 'left' ? 'bottom-6 left-6' :
                      layout.position === 'center' ? 'bottom-6 right-6' :
                      'top-6 right-6'
                    }`}
                    style={{
                      backgroundImage: "url('/mask2.png')",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      opacity: 0.15,
                      mixBlendMode: "screen",
                    }}
                  />
                  </motion.div>
                </TiltCard>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
