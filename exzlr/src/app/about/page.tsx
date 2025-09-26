"use client";

import { motion } from "framer-motion";
import { Atom, Cpu, TrendingUp, ShieldCheck, Layers, Globe, Workflow, GaugeCircle } from "lucide-react";
import { TiltCard } from "@/components/tilt-card";
import { TextGlow } from "@/components/text-glow";

export default function AboutPage() {
  return (
    <section className="container-lux py-16">
      <motion.h1 
        initial={{ opacity: 0, y: 8 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.4 }} 
        className="font-['ABeeZee'] text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight"
      >
        <TextGlow glowColor="rgba(34, 197, 94, 0.9)" glowIntensity={1.2}>
          <motion.span 
            className="bg-clip-text text-transparent transition-all duration-300 hover:scale-105 inline-block"
            whileHover={{ scale: 1.05 }}
            animate={{
              backgroundImage: [
                "linear-gradient(45deg, #ffffff, #ffd6a5, #2dd4bf, #ffb347, #ffffff)",
                "linear-gradient(45deg, #ffd6a5, #2dd4bf, #ffffff, #2dd4bf, #ffd6a5)",
                "linear-gradient(45deg, #2dd4bf, #ffffff, #ffb347, #ffffff, #2dd4bf)",
                "linear-gradient(45deg, #ffffff, #ffd6a5, #2dd4bf, #ffb347, #ffffff)"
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
            About
          </motion.span>
        </TextGlow>
      </motion.h1>
      <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.05 }} className="mt-4 text-neutral-300 max-w-3xl">
        We build opinionated, cloud-native platforms with strong defaults: security-first, data-resilient, and designed for scale. Our work spans SaaS product systems, automation pipelines, and developer experience.
      </motion.p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {[
          {
            icon: Workflow,
            title: "Automation",
            desc:
              "Workflow engines that orchestrate AI and humans-in-the-loop. Built-in retries, backoff, and circuit-breaking. Clear audit trails to meet governance and compliance needs.",
          },
          {
            icon: GaugeCircle,
            title: "Performance",
            desc:
              "Latency-aware design and cost-efficient scaling. Transparent SLOs with golden signals. Continuous profiling to keep the fast path fast under peak load.",
          },
          {
            icon: ShieldCheck,
            title: "Security",
            desc:
              "Defense-in-depth with continuous hardening. Secrets hygiene, zero-trust network posture, and exhaustive least-privilege policies validated in CI.",
          },
          {
            icon: Layers,
            title: "Architecture",
            desc:
              "Composable multi-tenant systems with clean boundaries. Event-driven primitives and idempotent operations. Contracts that scale teams, not just traffic.",
          },
          {
            icon: Cpu,
            title: "Engineering",
            desc:
              "Cloud-native toolchains and observability-first ops. Ephemeral environments, fast feedback loops, and paved roads that make the right thing the easy thing.",
          },
          {
            icon: TrendingUp,
            title: "Outcomes",
            desc:
              "Pragmatic delivery tied to measurable impact. Ship value in small, safe steps. Convert insights to roadmap—not just dashboards.",
          },
        ].map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            whileHover={{ scale: 1.02 }}
          >
            <TiltCard 
              className="grad-border p-6 rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur relative overflow-hidden" 
              intensity={15}
            >
              <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(500px circle at var(--mx,50%) var(--my,50%), rgba(99,102,241,0.12), transparent 40%)" }} />
              <f.icon className="h-6 w-6 text-brand.violet" />
              <h3 className="mt-3 font-medium">{f.title}</h3>
              <p className="mt-1 text-sm text-neutral-400 leading-relaxed">{f.desc}</p>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }} className="mt-12">
        <TiltCard 
          className="grad-border p-8 rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur" 
          intensity={10}
        >
          <h3 className="font-medium text-neutral-100">Principles</h3>
          <ul className="mt-3 text-sm text-neutral-400 space-y-2">
            <li>• Ship iteratively, with reliability as a feature.</li>
            <li>• Prefer explicit contracts and strong boundaries.</li>
            <li>• Build developer ergonomics that enable velocity.</li>
            <li>• Treat metrics and logs as first-class citizens.</li>
          </ul>
        </TiltCard>
      </motion.div>
    </section>
  );
}
