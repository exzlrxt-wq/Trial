"use client";

import { motion } from "framer-motion";
import { ArrowRight, Database, Shield, Eye, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { TiltCard } from "@/components/tilt-card";
import { TextGlow } from "@/components/text-glow";
import { FloatingProductCard } from "@/components/floating-product-card";
import { ImageMaskedText } from "@/components/image-masked-text";

export default function CymatrixPage() {
  return (
    <div className="min-h-screen">
      <section className="container-lux pt-16 pb-10">
        <div className="grid lg:grid-cols-2 gap-10 items-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.4 }} 
            transition={{ duration: 0.5 }} 
            className="text-center lg:text-left max-w-xl mx-auto lg:mx-0"
          >
            <div className="mb-8">
              <Database className="h-16 w-16 text-brand.violet mx-auto lg:mx-0 mb-6" />
            <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight mb-4">
              <ImageMaskedText
                text="Secure Your Digital"
                imageSrc="/mask2.png"
                className="inline-block mb-2"
                textClassName="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight"
              />
              <br /><span className="text-brand.violet">Universe.</span>
            </h1>
            <p className="text-neutral-300 text-xl mb-8">
              Advanced cybersecurity platform that protects your infrastructure with AI-powered threat detection.
            </p>
          </div>

          <div>
            <Link href="/billing" className="inline-flex items-center gap-2 rounded-xl border border-brand.violet/30 bg-gradient-to-r from-brand.violet/20 via-brand.pink/20 to-brand.violet/20 backdrop-blur-sm px-8 py-4 text-lg font-medium text-white hover:border-brand.violet/50 hover:from-brand.violet/30 hover:via-brand.pink/30 hover:to-brand.violet/30 transition-all duration-300 hover:scale-105">
              Subscribe to Exzlr
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          </motion.div>
          
          <div className="relative flex items-center justify-center">
            <FloatingProductCard 
              productName="Cymatrix"
              productIcon={Database}
              href="#"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: Shield,
              title: "Threat Detection",
              description: "AI-powered monitoring that identifies and neutralizes threats before they impact your systems."
            },
            {
              icon: Eye,
              title: "Continuous Monitoring",
              description: "24/7 surveillance of your entire infrastructure with real-time alerts and incident response."
            },
            {
              icon: AlertTriangle,
              title: "Risk Assessment",
              description: "Comprehensive security audits with actionable recommendations to strengthen your defenses."
            }
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <TiltCard 
                className="grad-border rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur p-6 text-center" 
                intensity={15}
              >
                <feature.icon className="h-8 w-8 text-brand.violet mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-neutral-400 text-sm">{feature.description}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, amount: 0.3 }} 
          transition={{ duration: 0.5 }} 
        >
          <TiltCard 
            className="grad-border rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur p-10 text-center" 
            intensity={10}
          >
            <h2 className="text-2xl font-semibold text-white mb-4">Cybersecurity Excellence</h2>
            <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
              Cymatrix provides enterprise-grade security that adapts to evolving threats. 
              Protect your digital assets with AI-driven defense systems that never sleep.
            </p>
          </TiltCard>
        </motion.div>
      </section>
    </div>
  );
}
