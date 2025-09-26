"use client";

import { motion } from "framer-motion";
import { ArrowRight, Shield, CheckCircle, FileText, Users, BarChart3 } from "lucide-react";
import Link from "next/link";
import { TiltCard } from "@/components/tilt-card";
import { TextGlow } from "@/components/text-glow";
import { FloatingProductCard } from "@/components/floating-product-card";
import { ImageMaskedText } from "@/components/image-masked-text";

export default function ComplianceFlowPage() {
  return (
    <div className="min-h-screen">
      <section className="container-lux pt-16 pb-10">
        <div className="relative">
          <div className="grid lg:grid-cols-3 gap-8 items-center mb-16">
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true, amount: 0.4 }} 
              transition={{ duration: 0.5 }} 
              className="text-center lg:text-left lg:col-span-2"
            >
              <div className="mb-6">
                <Shield className="h-12 w-12 text-brand.violet mx-auto lg:mx-0 mb-4" />
                <h1 className="font-['ABeeZee'] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mb-3">
                  <ImageMaskedText
                    text="Compliance, Simplified."
                    imageSrc="/mask2.png"
                    className="inline-block mb-2"
                    textClassName="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight"
                  />
                  <br />
                  <TextGlow glowColor="rgba(34, 197, 94, 0.9)" glowIntensity={1.2}>
                    <motion.span 
                      className="bg-clip-text text-transparent transition-all duration-300 hover:scale-105 inline-block"
                      whileHover={{ scale: 1.05 }}
                      animate={{
                        backgroundImage: [
                          "linear-gradient(45deg, #ffffff, #16a34a, #2dd4bf, #ffd6a5, #ffffff)",
                          "linear-gradient(45deg, #16a34a, #2dd4bf, #ffffff, #2dd4bf, #16a34a)",
                          "linear-gradient(45deg, #2dd4bf, #ffffff, #ffd6a5, #ffffff, #2dd4bf)",
                          "linear-gradient(45deg, #ffffff, #16a34a, #2dd4bf, #ffd6a5, #ffffff)"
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
                      Confidence, Guaranteed.
                    </motion.span>
                  </TextGlow>
                </h1>
                <p className="text-neutral-300 text-lg mb-6">
                  Automate audits, streamline documentation, and stay regulation-ready without the headache.
                </p>
              </div>

            <div>
              <Link href="/billing" className="inline-flex items-center gap-2 rounded-xl border border-brand.violet/30 bg-gradient-to-r from-brand.violet/20 via-brand.pink/20 to-brand.violet/20 backdrop-blur-sm px-6 py-4 text-sm font-medium text-white hover:border-brand.violet/50 hover:from-brand.violet/30 hover:via-brand.pink/30 hover:to-brand.violet/30 transition-all duration-300 hover:scale-105">
                Subscribe to Exzlr
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            </motion.div>
            
            <div className="relative flex items-center justify-center lg:col-span-1">
              <div className="scale-75 lg:scale-90">
                <FloatingProductCard 
                  productName="ComplianceFlow"
                  productIcon={Shield}
                  href="#"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: FileText,
              title: "Automated Documentation",
              description: "Generate compliance reports automatically with AI-powered analysis and real-time updates."
            },
            {
              icon: Users,
              title: "Team Collaboration",
              description: "Coordinate compliance efforts across departments with role-based access and workflow management."
            },
            {
              icon: BarChart3,
              title: "Risk Analytics",
              description: "Monitor compliance metrics with advanced analytics and predictive risk assessment tools."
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
            <h2 className="text-2xl font-semibold text-white mb-4">Why Choose ComplianceFlow?</h2>
            <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
              In today's complex regulatory environment, staying compliant shouldn't be a burden. 
              ComplianceFlow transforms compliance from a reactive process into a proactive advantage, 
              giving you the confidence to focus on growing your business while staying ahead of regulations.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {[
                "SOC 2 Compliance", "GDPR Ready", "HIPAA Certified", "ISO 27001", "PCI DSS", "FedRAMP"
              ].map((standard, i) => (
                <span key={i} className="flex items-center gap-2 bg-neutral-800 px-3 py-2 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-brand.violet" />
                  <span className="text-neutral-300">{standard}</span>
                </span>
              ))}
            </div>
          </TiltCard>
        </motion.div>
      </section>
    </div>
  );
}
