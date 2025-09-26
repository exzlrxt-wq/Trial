"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Rocket, Cog, Bot, Play, MessageCircle, Calendar, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { InteractiveOrb } from "@/components/interactive-orb";
import { TextGlow } from "@/components/text-glow";
import { TiltCard } from "@/components/tilt-card";
import { CustomMediaPlayer } from "@/components/custom-media-player";
import { ImageMaskedText } from "@/components/image-masked-text";
import { ParallaxMedia } from "@/components/parallax-media";
import { FAQSection } from "@/components/faq-section";

export default function HomePage() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <div ref={ref}>
      <section className="relative overflow-hidden">
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ perspective: 1000 }}>
          <motion.div style={{ y }} className="absolute inset-0 bg-brand-gradient opacity-30 blur-3xl" />
        </motion.div>
        
        {/* Gradient Shadow Effect */}
        <div className="absolute inset-0 pointer-events-none -z-10">
          <div className="absolute inset-0 bg-gradient-to-r from-brand.violet/20 via-transparent to-brand.pink/20 blur-2xl scale-110" />
          <div className="absolute inset-0 bg-gradient-to-b from-brand.violet/15 via-transparent to-brand.pink/15 blur-xl scale-105" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand.violet/10 to-transparent blur-3xl scale-125" />
        </div>

        <div className="container-lux pt-32 pb-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="text-center lg:text-left max-w-xl mx-auto lg:mx-0">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    y: [0, -8, 0, -4, 0],
                  }}
                  transition={{ 
                    duration: 0.8, 
                    ease: "easeOut",
                    y: {
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                  className="font-['ABeeZee'] text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="block"
                  >
                    <motion.div
                      className="relative"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    >
                      <ImageMaskedText
                        text="Innovative"
                        imageSrc="/mask.png"
                        className="inline-block"
                        textClassName="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight"
                      />
                    </motion.div>
                  </motion.div>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="block"
                  >
                    <TextGlow glowColor="rgba(255, 255, 255, 0.9)" glowIntensity={1.2}>
                      <motion.span 
                        className="bg-clip-text text-transparent transition-all duration-300 hover:scale-105 inline-block"
                        whileHover={{ scale: 1.05 }}
                        animate={{
                          backgroundImage: [
                            "linear-gradient(45deg, #ffffff, #2d1b69, #7c3aed, #2d1b69, #ffffff)",
                            "linear-gradient(45deg, #2d1b69, #7c3aed, #ffffff, #7c3aed, #2d1b69)",
                            "linear-gradient(45deg, #7c3aed, #ffffff, #2d1b69, #ffffff, #7c3aed)",
                            "linear-gradient(45deg, #ffffff, #2d1b69, #7c3aed, #2d1b69, #ffffff)"
                          ]
                        }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        style={{
                          backgroundSize: "300% 100%"
                        }}
                      >
                        SaaS
                      </motion.span>
                    </TextGlow>{" "}
                    Solutions
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="block"
                  >
                    &{" "}
                      <TextGlow glowColor="rgba(255, 255, 255, 0.9)" glowIntensity={1.2}>
                        <motion.span 
                          className="bg-clip-text text-transparent transition-all duration-300 hover:scale-105 inline-block"
                          whileHover={{ scale: 1.05 }}
                          animate={{
                            backgroundImage: [
                              "linear-gradient(135deg, #ffffff, #831843, #ec4899, #831843, #ffffff)",
                              "linear-gradient(135deg, #831843, #ec4899, #ffffff, #ec4899, #831843)",
                              "linear-gradient(135deg, #ec4899, #ffffff, #831843, #ffffff, #ec4899)",
                              "linear-gradient(135deg, #ffffff, #831843, #ec4899, #831843, #ffffff)"
                            ]
                          }}
                          transition={{
                            duration: 7,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          style={{
                            backgroundSize: "250% 100%"
                          }}
                        >
                          Web Services
                        </motion.span>
                      </TextGlow>
                  </motion.span>
                </motion.h1>
                
                {/* Animated underline */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                  className="h-1 bg-gradient-to-r from-brand.violet via-brand.pink to-brand.violet mt-2 origin-left"
                />
              </motion.div>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  y: [0, -6, 0, -3, 0],
                }}
                transition={{ 
                  duration: 0.8, 
                  delay: 1,
                  y: {
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }
                }}
                className="mt-6 text-neutral-300 text-base sm:text-lg leading-relaxed"
              >
                We build{" "}
                <motion.span 
                  className="text-white font-medium relative"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2, duration: 0.6, ease: "easeOut" }}
                  whileHover={{ 
                    scale: 1.05,
                    textShadow: "0 0 10px rgba(255, 255, 255, 0.5)"
                  }}
                >
                  opinionated
                </motion.span>
                ,{" "}
                <motion.span 
                  className="text-white font-medium relative"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.3, duration: 0.6, ease: "easeOut" }}
                  whileHover={{ 
                    scale: 1.05,
                    textShadow: "0 0 10px rgba(255, 255, 255, 0.5)"
                  }}
                >
                  cloud-native
                </motion.span>{" "}
                platforms that{" "}
                <motion.span 
                  className="text-brand.violet font-medium relative"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4, duration: 0.6, ease: "easeOut" }}
                  whileHover={{ 
                    scale: 1.05,
                    textShadow: "0 0 15px rgba(139, 92, 246, 0.6)"
                  }}
                >
                  compress time-to-value
                </motion.span>
                :{" "}
                <motion.span 
                  className="text-brand.pink font-medium relative"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.5, duration: 0.6, ease: "easeOut" }}
                  whileHover={{ 
                    scale: 1.05,
                    textShadow: "0 0 15px rgba(236, 72, 153, 0.6)"
                  }}
                >
                  AI-native workflows
                </motion.span>
                {" "}and{" "}
                <motion.span 
                  className="text-white font-medium relative"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6, duration: 0.6, ease: "easeOut" }}
                  whileHover={{ 
                    scale: 1.05,
                    textShadow: "0 0 10px rgba(255, 255, 255, 0.5)"
                  }}
                >
                  resilient architecture
                </motion.span>
                .
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  y: [0, -5, 0, -2, 0],
                }}
                transition={{ 
                  duration: 0.8, 
                  delay: 1.4,
                  y: {
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.4
                  }
                }}
                className="mt-8 flex items-center lg:justify-start justify-center gap-3"
              >
                <motion.div
                  animate={{
                    y: [0, -3, 0, -1, 0],
                  }}
                  transition={{
                    y: {
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5
                    }
                  }}
                  whileHover={{ 
                    scale: 1.08,
                    y: -4,
                    boxShadow: "0 20px 40px rgba(139, 92, 246, 0.3), 0 0 20px rgba(139, 92, 246, 0.2)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-brand.violet/20 to-brand.pink/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Link href="/products" className="relative button-hover inline-flex items-center gap-2 rounded-xl border border-brand.violet/30 bg-gradient-to-r from-brand.violet/20 via-brand.pink/20 to-brand.violet/20 backdrop-blur-sm px-6 py-4 text-sm font-medium text-white hover:border-brand.violet/50 hover:from-brand.violet/30 hover:via-brand.pink/30 hover:to-brand.violet/30 transition-all duration-300 shadow-lg hover:shadow-2xl">
                    <TextGlow glowColor="rgba(139, 92, 246, 0.8)" glowIntensity={1.5}>
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.6 }}
                        className="flex items-center gap-2"
                      >
                        <Rocket className="w-4 h-4" />
                        Start Free Trial
                      </motion.span>
                    </TextGlow>
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.7 }}
                      whileHover={{ x: 2 }}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </motion.div>
                  </Link>
                </motion.div>
                
                <motion.div
                  animate={{
                    y: [0, -4, 0, -2, 0],
                  }}
                  transition={{
                    y: {
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1
                    }
                  }}
                  whileHover={{ 
                    scale: 1.08,
                    y: -4,
                    boxShadow: "0 20px 40px rgba(236, 72, 153, 0.3), 0 0 20px rgba(236, 72, 153, 0.2)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-brand.pink/20 to-brand.violet/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Link href="/contact" className="relative cta-glow button-hover inline-flex items-center gap-2 rounded-xl border border-brand.pink/30 bg-gradient-to-r from-brand.pink/20 via-brand.violet/20 to-brand.pink/20 backdrop-blur-sm px-6 py-4 text-sm font-medium text-white hover:border-brand.pink/50 hover:from-brand.pink/30 hover:via-brand.violet/30 hover:to-brand.pink/30 transition-all duration-300 shadow-lg hover:shadow-2xl">
                    <TextGlow glowColor="rgba(236, 72, 153, 0.8)" glowIntensity={1.5}>
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.8 }}
                        className="flex items-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Talk to Sales
                      </motion.span>
                    </TextGlow>
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.9 }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="ml-1"
                    >
                      <div className="w-2 h-2 bg-brand.pink rounded-full animate-pulse" />
                    </motion.div>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
            <div className="relative flex items-center justify-center">
              <InteractiveOrb />
            </div>
          </div>

          <div className="mt-28 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Rocket, title: "Platform Acceleration", desc: "From MVP to enterprise: CI/CD, observability, and tenancy out of the box." },
              { icon: Cog, title: "Operational Excellence", desc: "SLA-first mindset with secure defaults and zero-downtime pragmatism." },
              { icon: Bot, title: "AI-Native Workflows", desc: "Human-in-the-loop systems that orchestrate automation with context." },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 10, rotateX: -6 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: 0.1 * i }} whileHover={{ scale: 1.02 }}>
                <TiltCard 
                  className="grad-border rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur p-6 relative overflow-hidden shadow-2xl" 
                  intensity={15}
                >
                  <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(217,70,239,0.12), transparent 40%)" }} />
                  <item.icon className="h-6 w-6 text-brand.violet" />
                  <h3 className="mt-3 text-lg font-medium">{item.title}</h3>
                  <p className="mt-1 text-sm text-neutral-400">{item.desc}</p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Parallax Media Section */}
      <ParallaxMedia 
        images={[
          "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80",
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
        ]}
        className="relative"
      />

      {/* Video Player Section - Positioned between 2nd and 3rd parallax image */}
      <section className="relative z-30 bg-neutral-950">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 py-16"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-400 mb-2">See It In Action</p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-100 mb-4">
            Experience Our Platform
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Watch how our innovative SaaS solutions transform your business operations with seamless workflows and intelligent automation.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto pb-16">
          <CustomMediaPlayer 
            videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            className="w-full"
          />
        </div>
      </section>

      {/* Strategic CTA Section */}
      <section className="py-20 bg-gradient-to-b from-neutral-950 to-black">
        <div className="container-lux">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-neutral-400 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of companies already using Exzlr to streamline their operations and accelerate growth.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <Link href="/products" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-brand.violet to-brand.pink text-white font-semibold rounded-xl hover:shadow-2xl transition-all duration-300">
                  <Rocket className="w-5 h-5" />
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 border border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300">
                  <Calendar className="w-5 h-5" />
                  Schedule Demo
                </Link>
              </motion.div>
            </div>
            
            <div className="mt-8 flex items-center justify-center gap-8 text-sm text-neutral-500">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>14-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

    </div>
  );
}
