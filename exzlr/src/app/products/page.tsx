"use client";

import { motion } from "framer-motion";
import { ArrowRight, Shield, Users, Leaf, UserCheck, Zap, Brain, TrendingUp, Code, Database } from "lucide-react";
import Link from "next/link";
import { TiltCard } from "@/components/tilt-card";
import { RollingText } from "@/components/rolling-text";
import { TextGlow } from "@/components/text-glow";

const products = [
  { 
    icon: Shield, 
    name: "ComplianceFlow", 
    tagline: "Compliance, Simplified. Confidence, Guaranteed.",
    description: "Automate audits, streamline documentation, and stay regulation-ready without the headache.",
    campaign: "Stay Ahead, Stay Safe",
    href: "/products/complianceflow"
  },
  { 
    icon: Users, 
    name: "ClientShelf", 
    tagline: "Where Every Client Has a Place.",
    description: "A modern client portal that keeps documents, updates, and communication organized in one secure shelf.",
    campaign: "Impress Every Client",
    href: "/products/clientshelf"
  },
  { 
    icon: Leaf, 
    name: "CarbonGreen", 
    tagline: "Measure Today. Offset Tomorrow. Grow Forever.",
    description: "Track, reduce, and offset your carbon footprint with actionable insights and real-time analytics.",
    campaign: "Green is the New Growth",
    href: "/products/carbongreen"
  },
  { 
    icon: UserCheck, 
    name: "Onboardly", 
    tagline: "Onboarding That Feels Like Magic.",
    description: "Turn hiring chaos into a seamless experience with automated onboarding flows, tasks, and reminders.",
    campaign: "Day One, Done Right",
    href: "/products/onboardly"
  },
  { 
    icon: Zap, 
    name: "Streamline", 
    tagline: "One Dashboard. Endless Efficiency.",
    description: "Break silos, connect tools, and manage operations from a single command center.",
    campaign: "Chaos Out. Clarity In.",
    href: "/products/streamline"
  },
  { 
    icon: Brain, 
    name: "MindGarden", 
    tagline: "Grow Ideas, Harvest Clarity.",
    description: "Your AI-powered space to brainstorm, structure, and grow ideas into actionable projects.",
    campaign: "Plant a Thought. Watch it Grow.",
    href: "/products/mindgarden"
  },
  { 
    icon: TrendingUp, 
    name: "LeadFlow", 
    tagline: "Never Let a Lead Slip Away Again.",
    description: "Capture, track, and convert leads effortlessly with automated pipelines and smart follow-ups.",
    campaign: "Every Lead. Every Time.",
    href: "/products/leadflow"
  },
  { 
    icon: Code, 
    name: "CodeToWave", 
    tagline: "From Code to Deployment in Waves.",
    description: "Streamline your development workflow with automated CI/CD pipelines and intelligent code analysis.",
    campaign: "Ride the Wave of Innovation",
    href: "/products/codetowave"
  },
  { 
    icon: Database, 
    name: "Cymatrix", 
    tagline: "Secure Your Digital Universe.",
    description: "Advanced cybersecurity platform that protects your infrastructure with AI-powered threat detection.",
    campaign: "Defend. Detect. Dominate.",
    href: "/products/cymatrix"
  },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      <section className="container-lux py-16">
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-400">Our Suite</p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-neutral-100">
            <RollingText 
              words={["Complete SaaS Ecosystem", "Comprehensive Business Suite", "Integrated Platform Solutions", "Full-Stack SaaS Platform"]}
              staggerDelay={0.08}
              animationDuration={0.6}
              cycleDelay={4000}
              className="inline-block"
              style={{
                color: "#f5f5f5"
              }}
            />
          </h2>
          <p className="mt-2 text-neutral-400 max-w-2xl mx-auto">Nine powerful applications designed to streamline every aspect of your business operations.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <motion.div 
              key={product.name} 
              initial={{ opacity: 0, y: 10, rotateX: -6 }} 
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }} 
              viewport={{ once: true, amount: 0.2 }} 
              transition={{ duration: 0.5, delay: 0.1 * i }} 
              whileHover={{ scale: 1.02 }} 
            >
              <TiltCard 
                className="grad-border rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur p-6 relative overflow-hidden shadow-2xl cursor-pointer" 
                intensity={15}
              >
                <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(217,70,239,0.12), transparent 40%)" }} />
                <Link href={product.href as any} className="block">
                  <product.icon className="h-6 w-6 text-brand.violet" />
                  <h3 className="mt-3 text-lg font-medium text-white">{product.name}</h3>
                  <p className="mt-1 text-sm text-neutral-300 font-medium">{product.tagline}</p>
                  <p className="mt-2 text-xs text-neutral-400">{product.description}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-brand.violet font-medium">{product.campaign}</span>
                    <ArrowRight className="h-4 w-4 text-neutral-400" />
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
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
            <Link href="/billing" className="relative cta-glow button-hover inline-flex items-center gap-3 rounded-xl border border-gradient-to-r from-brand.violet/40 to-brand.pink/40 bg-gradient-to-r from-brand.violet/25 via-brand.pink/25 to-brand.violet/25 backdrop-blur-sm px-10 py-5 text-lg font-semibold text-white hover:border-brand.violet/60 hover:from-brand.violet/35 hover:via-brand.pink/35 hover:to-brand.violet/35 transition-all duration-300 shadow-2xl hover:shadow-3xl">
              <TextGlow glowColor="rgba(255, 255, 255, 0.9)" glowIntensity={1.8}>
                <span>Get Access to All Apps</span>
              </TextGlow>
              <motion.div
                whileHover={{ x: 3, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <ArrowRight className="h-5 w-5" />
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
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
