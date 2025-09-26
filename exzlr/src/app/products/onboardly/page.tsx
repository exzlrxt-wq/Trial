"use client";

import { motion } from "framer-motion";
import { ArrowRight, UserCheck, Users, Clock, CheckCircle, FileText } from "lucide-react";
import Link from "next/link";
import { TiltCard } from "@/components/tilt-card";
import { TextGlow } from "@/components/text-glow";
import { FloatingProductCard } from "@/components/floating-product-card";
import { ImageMaskedText } from "@/components/image-masked-text";

export default function OnboardlyPage() {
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
              <UserCheck className="h-16 w-16 text-brand.violet mx-auto lg:mx-0 mb-6" />
            <h1 className="font-['ABeeZee'] text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight mb-4">
              <ImageMaskedText
                text="Onboarding That Feels"
                imageSrc="/mask2.png"
                className="inline-block mb-2"
                textClassName="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight"
              />
              <br />
              <TextGlow glowColor="rgba(20, 184, 166, 0.9)" glowIntensity={1.2}>
                <motion.span 
                  className="bg-clip-text text-transparent transition-all duration-300 hover:scale-105 inline-block"
                  whileHover={{ scale: 1.05 }}
                  animate={{
                    backgroundImage: [
                      "linear-gradient(45deg, #ffffff, #f3f4f6, #2dd4bf, #e2e8f0, #ffffff)",
                      "linear-gradient(45deg, #f3f4f6, #2dd4bf, #ffffff, #2dd4bf, #f3f4f6)",
                      "linear-gradient(45deg, #2dd4bf, #ffffff, #e2e8f0, #ffffff, #2dd4bf)",
                      "linear-gradient(45deg, #ffffff, #f3f4f6, #2dd4bf, #e2e8f0, #ffffff)"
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
                  Like Magic.
                </motion.span>
              </TextGlow>
            </h1>
            <p className="text-neutral-300 text-xl mb-8">
              Turn hiring chaos into a seamless experience with automated onboarding flows, tasks, and reminders.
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
              productName="Onboardly"
              productIcon={UserCheck}
              href="#"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: Users,
              title: "Automated Workflows",
              description: "Create custom onboarding sequences that guide new hires through every step of their journey."
            },
            {
              icon: Clock,
              title: "Task Management",
              description: "Track completion status and send automated reminders to ensure nothing falls through the cracks."
            },
            {
              icon: FileText,
              title: "Document Collection",
              description: "Securely collect and organize all necessary paperwork with digital signatures and verification."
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
            <h2 className="text-2xl font-semibold text-white mb-4">First Impressions Matter</h2>
            <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
              Onboardly transforms the chaotic first day into a smooth, professional experience. 
              New hires feel welcomed and prepared, while HR teams save hours of manual work.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {[
                "Automated Checklists", "Digital Forms", "Welcome Videos", "Team Introductions", "Equipment Setup", "Training Modules"
              ].map((feature, i) => (
                <span key={i} className="flex items-center gap-2 bg-neutral-800 px-3 py-2 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-brand.violet" />
                  <span className="text-neutral-300">{feature}</span>
                </span>
              ))}
            </div>
          </TiltCard>
        </motion.div>
      </section>
    </div>
  );
}
