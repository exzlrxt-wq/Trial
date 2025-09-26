"use client";

import { motion } from "framer-motion";
import { ArrowRight, Leaf, TrendingUp, Target, Globe } from "lucide-react";
import Link from "next/link";
import { TiltCard } from "@/components/tilt-card";
import { TextGlow } from "@/components/text-glow";
import { FloatingProductCard } from "@/components/floating-product-card";
import { ImageMaskedText } from "@/components/image-masked-text";

export default function CarbonGreenPage() {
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
              <Leaf className="h-16 w-16 text-brand.violet mx-auto lg:mx-0 mb-6" />
              <h1 className="font-['ABeeZee'] text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight mb-4">
                <ImageMaskedText
                  text="Measure Today. Offset Tomorrow."
                  imageSrc="/mask2.png"
                  className="inline-block mb-2"
                  textClassName="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight"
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
                    Grow Forever.
                  </motion.span>
                </TextGlow>
              </h1>
              <p className="text-neutral-300 text-xl mb-8">
                Track, reduce, and offset your carbon footprint with actionable insights and real-time analytics.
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
              productName="CarbonGreen"
              productIcon={Leaf}
              href="#"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: TrendingUp,
              title: "Carbon Tracking",
              description: "Monitor your environmental impact with detailed analytics and automated data collection."
            },
            {
              icon: Target,
              title: "Reduction Goals",
              description: "Set and track sustainability targets with AI-powered recommendations for improvement."
            },
            {
              icon: Globe,
              title: "Offset Programs",
              description: "Invest in verified carbon offset projects to neutralize your environmental footprint."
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
            <h2 className="text-2xl font-semibold text-white mb-4">Sustainability Made Simple</h2>
            <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
              CarbonGreen makes environmental responsibility accessible and actionable. 
              Turn your sustainability goals into measurable progress with data-driven insights.
            </p>
          </TiltCard>
        </motion.div>
      </section>
    </div>
  );
}
