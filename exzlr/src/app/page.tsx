"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Rocket, Cog, Bot } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { MouseSpotlight } from "@/components/mouse-spotlight";
import { InteractiveOrb } from "@/components/interactive-orb";

export default function HomePage() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <div ref={ref}>
      <MouseSpotlight />
      <section className="relative overflow-hidden">
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ perspective: 1000 }}>
          <motion.div style={{ y }} className="absolute inset-0 bg-brand-gradient opacity-30 blur-3xl" />
        </motion.div>

        <div className="container-lux pt-16 pb-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="text-center lg:text-left max-w-xl mx-auto lg:mx-0">
              <motion.h1 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.5 }} className="font-[var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
                Innovative <span className="transition-colors hover:text-white">SaaS</span> Solutions & <span className="transition-colors hover:text-white">Web Services</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6, delay: 0.05 }} className="mt-4 text-neutral-300 text-base sm:text-lg">
                We build opinionated, cloud-native platforms that compress time-to-value: automated ops, AI-native workflows, and resilient multi-tenant architecture designed for scale.
              </motion.p>
              <div className="mt-8 flex items-center lg:justify-start justify-center gap-3">
                <Link href="#coming-soon" className="button-hover inline-flex items-center gap-2 rounded-lg border border-white/10 bg-neutral-900/60 px-5 py-3 text-sm hover:bg-neutral-800">
                  Explore what’s coming <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/contact" className="button-hover inline-flex items-center gap-2 rounded-lg bg-brand-gradient-strong text-white border border-white/10 px-5 py-3 text-sm">
                  Get in touch
                </Link>
              </div>
            </div>
            <div className="relative flex items-center justify-center">
              <InteractiveOrb />
            </div>
          </div>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Rocket, title: "Platform Acceleration", desc: "From MVP to enterprise: CI/CD, observability, and tenancy out of the box." },
              { icon: Cog, title: "Operational Excellence", desc: "SLA-first mindset with secure defaults and zero-downtime pragmatism." },
              { icon: Bot, title: "AI-Native Workflows", desc: "Human-in-the-loop systems that orchestrate automation with context." },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 10, rotateX: -6 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: 0.1 * i }} whileHover={{ scale: 1.02 }} className="grad-border rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur p-6 relative overflow-hidden shadow-2xl" style={{ transformStyle: "preserve-3d" }}>
                <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(217,70,239,0.12), transparent 40%)" }} />
                <item.icon className="h-6 w-6 text-brand.violet" />
                <h3 className="mt-3 text-lg font-medium">{item.title}</h3>
                <p className="mt-1 text-sm text-neutral-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="coming-soon" className="container-lux py-16">
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className="grad-border rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur p-10 text-center shadow-2xl">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-400">Coming Soon</p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-neutral-100">A new suite of composable services for modern businesses</h2>
          <p className="mt-2 text-neutral-400 max-w-2xl mx-auto">Private beta launches iteratively. If you solve for automation, governance, and delightful UX at once—we should talk.</p>
        </motion.div>
      </section>
    </div>
  );
}
