"use client";

import { motion } from "framer-motion";
import { LogOut, ExternalLink } from "lucide-react";
import { TextGlow } from "@/components/text-glow";
import { TiltCard } from "@/components/tilt-card";
import { ImageMaskedText } from "@/components/image-masked-text";

export default function Dashboard() {
  const apps = [
    { 
      name: "ComplianceFlow", 
      desc: "Automated compliance & risk management.", 
      url: "https://complianceflow.exzlr.com",
      icon: "",
      gradient: "from-blue-500/20 to-indigo-600/20"
    },
    { 
      name: "ClientShelf", 
      desc: "Smart client relationship & document shelf.", 
      url: "https://clientshelf.exzlr.com",
      icon: "",
      gradient: "from-purple-500/20 to-violet-600/20"
    },
    { 
      name: "CarbonGreen", 
      desc: "Sustainability tracking & green compliance.", 
      url: "https://carbongreen.exzlr.com",
      icon: "",
      gradient: "from-green-500/20 to-emerald-600/20"
    },
    { 
      name: "Onboardly", 
      desc: "Seamless onboarding automation for clients.", 
      url: "https://onboardly.exzlr.com",
      icon: "",
      gradient: "from-cyan-500/20 to-blue-600/20"
    },
    { 
      name: "Streamline", 
      desc: "Project workflow automation & reporting.", 
      url: "https://streamline.exzlr.com",
      icon: "",
      gradient: "from-yellow-500/20 to-orange-600/20"
    },
    { 
      name: "MindGarden", 
      desc: "AI-powered productivity & mental wellness.", 
      url: "https://mindgarden.exzlr.com",
      icon: "",
      gradient: "from-pink-500/20 to-rose-600/20"
    },
    { 
      name: "LeadFlow", 
      desc: "Smart lead generation & CRM workflows.", 
      url: "https://leadflow.exzlr.com",
      icon: "",
      gradient: "from-indigo-500/20 to-purple-600/20"
    },
    { 
      name: "CodeToWave", 
      desc: "Developer-focused automation & API hub.", 
      url: "https://codetowave.exzlr.com",
      icon: "",
      gradient: "from-slate-500/20 to-gray-600/20"
    },
    { 
      name: "Cymatrix", 
      desc: "Data intelligence & analytics platform.", 
      url: "https://cymatrix.exzlr.com",
      icon: "",
      gradient: "from-red-500/20 to-pink-600/20"
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 antialiased relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-brand.violet/20 via-transparent to-brand.pink/20 blur-2xl scale-110" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand.violet/15 via-transparent to-brand.pink/15 blur-xl scale-105" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand.violet/10 to-transparent blur-3xl scale-125" />
      </div>

      {/* Mouse trail background */}
      <div 
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          backgroundImage: "radial-gradient(1200px circle at 10% 10%, rgba(99,102,241,0.22), transparent 40%), radial-gradient(900px circle at 90% 30%, rgba(236,72,153,0.12), transparent 40%)"
        }}
      />

      <div className="container-lux pt-16 pb-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-between items-center mb-12"
        >
          <div className="text-center lg:text-left">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-['ABeeZee'] text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                className="relative"
              >
                <ImageMaskedText
                  text="Exzlr Dashboard"
                  imageSrc="/mask.png"
                  className="inline-block"
                  textClassName="font-['ABeeZee'] text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight"
                />
              </motion.div>
            </motion.h1>
            
            {/* Animated underline */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
              className="h-1 bg-gradient-to-r from-brand.violet via-brand.pink to-brand.violet mt-2 origin-left"
            />

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="mt-4 text-neutral-300 text-lg"
            >
              Access all your{" "}
              <motion.span 
                className="text-brand.violet font-medium"
                whileHover={{ 
                  scale: 1.05,
                  textShadow: "0 0 15px rgba(139, 92, 246, 0.6)"
                }}
              >
                SaaS applications
              </motion.span>{" "}
              from one central hub
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ 
              scale: 1.05,
              y: -2,
              boxShadow: "0 20px 40px rgba(236, 72, 153, 0.3), 0 0 20px rgba(236, 72, 153, 0.2)"
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-brand.pink/20 to-brand.violet/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <button className="relative cta-glow button-hover inline-flex items-center gap-2 rounded-xl border border-brand.pink/30 bg-gradient-to-r from-brand.pink/20 via-brand.violet/20 to-brand.pink/20 backdrop-blur-sm px-6 py-4 text-sm font-medium text-white hover:border-brand.pink/50 hover:from-brand.pink/30 hover:via-brand.violet/30 hover:to-brand.pink/30 transition-all duration-300 shadow-lg hover:shadow-2xl">
              <TextGlow glowColor="rgba(236, 72, 153, 0.8)" glowIntensity={1.5}>
                <LogOut className="mr-2 h-4 w-4"/>
                Logout
              </TextGlow>
            </button>
          </motion.div>
        </motion.div>
        
        {/* Apps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {apps.map((app, i) => (
            <motion.div
              key={app.name}
              initial={{ opacity: 0, y: 20, rotateX: -6 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <TiltCard 
                className="grad-border rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur p-6 relative overflow-hidden shadow-2xl cursor-pointer" 
                intensity={15}
              >
                <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(217,70,239,0.12), transparent 40%)" }} />
                
                <div className="relative z-10">
                  {/* App Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                    className="text-3xl mb-4"
                  >
                    {app.icon}
                  </motion.div>

                  {/* App Name */}
                  <motion.h3 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    className="text-xl font-semibold text-white mb-2"
                  >
                    <TextGlow glowColor="rgba(139, 92, 246, 0.6)" glowIntensity={1.2}>
                      {app.name}
                    </TextGlow>
                  </motion.h3>

                  {/* Description */}
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                    className="text-neutral-300 mb-6 text-sm leading-relaxed"
                  >
                    {app.desc}
                  </motion.p>

                  {/* Open App Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                    whileHover={{ 
                      scale: 1.05,
                      y: -2,
                      boxShadow: "0 15px 30px rgba(139, 92, 246, 0.4), 0 0 20px rgba(139, 92, 246, 0.3)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="relative"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-brand.violet/20 to-brand.pink/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <a 
                      href={app.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="relative cta-glow button-hover inline-flex items-center gap-2 rounded-xl border border-brand.violet/30 bg-gradient-to-r from-brand.violet/20 via-brand.pink/20 to-brand.violet/20 backdrop-blur-sm px-6 py-3 text-sm font-medium text-white hover:border-brand.violet/50 hover:from-brand.violet/30 hover:via-brand.pink/30 hover:to-brand.violet/30 transition-all duration-300 shadow-lg hover:shadow-2xl w-full justify-center"
                    >
                      <TextGlow glowColor="rgba(139, 92, 246, 0.8)" glowIntensity={1.5}>
                        Open App
                      </TextGlow>
                      <motion.div
                        whileHover={{ x: 2, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </motion.div>
                    </a>
                  </motion.div>

                  {/* Status Indicator */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                    className="mt-4 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <motion.div
                        className="w-2 h-2 bg-green-400 rounded-full"
                        animate={{ 
                          scale: [1, 1.2, 1],
                          opacity: [0.7, 1, 0.7]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                      <span className="text-xs text-green-400 font-medium">Online</span>
                    </div>
                    <span className="text-xs text-neutral-500">v2.1.0</span>
                  </motion.div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Footer CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-16 text-center"
        >
          <motion.div
            whileHover={{ 
              scale: 1.05,
              y: -6,
              boxShadow: "0 25px 50px rgba(139, 92, 246, 0.4), 0 0 30px rgba(236, 72, 153, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative inline-block"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-brand.violet/30 via-brand.pink/30 to-brand.violet/30 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <a 
              href="/billing" 
              className="relative cta-glow button-hover inline-flex items-center gap-3 rounded-xl border border-gradient-to-r from-brand.violet/40 to-brand.pink/40 bg-gradient-to-r from-brand.violet/25 via-brand.pink/25 to-brand.violet/25 backdrop-blur-sm px-10 py-5 text-lg font-semibold text-white hover:border-brand.violet/60 hover:from-brand.violet/35 hover:via-brand.pink/35 hover:to-brand.violet/35 transition-all duration-300 shadow-2xl hover:shadow-3xl"
            >
              <TextGlow glowColor="rgba(255, 255, 255, 0.9)" glowIntensity={1.8}>
                <span>Manage All Subscriptions</span>
              </TextGlow>
              <motion.div
                whileHover={{ x: 3, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <ExternalLink className="h-5 w-5" />
              </motion.div>
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-brand.violet to-brand.pink rounded-full"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
