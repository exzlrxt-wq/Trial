"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight, Zap, Crown, Building2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { TiltCard } from "@/components/tilt-card";
import { TextGlow } from "@/components/text-glow";

export default function BillingPage() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Starter",
      icon: Zap,
      monthlyPrice: 29,
      yearlyPrice: 290,
      description: "Perfect for small teams getting started",
      features: [
        "Access to all 9 SaaS applications",
        "Up to 5 team members",
        "Up to 10 projects per app",
        "Basic support",
        "Standard integrations",
        "Mobile apps included"
      ],
      cta: "Start Free Trial",
      popular: false
    },
    {
      name: "Pro",
      icon: Crown,
      monthlyPrice: 79,
      yearlyPrice: 790,
      description: "Ideal for growing businesses",
      features: [
        "Access to all 9 SaaS applications",
        "Up to 25 team members",
        "Unlimited projects",
        "Priority support",
        "Advanced integrations",
        "Custom workflows",
        "Analytics dashboard",
        "API access"
      ],
      cta: "Start Free Trial",
      popular: true
    },
    {
      name: "Enterprise",
      icon: Building2,
      monthlyPrice: 199,
      yearlyPrice: 1990,
      description: "For large organizations",
      features: [
        "Access to all 9 SaaS applications",
        "Unlimited team members",
        "Unlimited projects",
        "24/7 dedicated support",
        "Custom integrations",
        "White-label options",
        "Advanced security",
        "SLA guarantees",
        "Custom training"
      ],
      cta: "Contact Sales",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen">
      <section className="container-lux pt-16 pb-10">
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, amount: 0.4 }} 
          transition={{ duration: 0.5 }} 
          className="text-center mb-12"
        >
          <h1 className="font-['ABeeZee'] text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight mb-4">
            One 
            <TextGlow glowColor="rgba(139, 92, 246, 0.9)" glowIntensity={1.2}>
              <motion.span 
                className="bg-clip-text text-transparent transition-all duration-300 hover:scale-105 inline-block"
                whileHover={{ scale: 1.05 }}
                animate={{
                  backgroundImage: [
                    "linear-gradient(45deg, #ffffff, #e2e8f0, #2dd4bf, #f3f4f6, #ffffff)",
                    "linear-gradient(45deg, #e2e8f0, #2dd4bf, #ffffff, #2dd4bf, #e2e8f0)",
                    "linear-gradient(45deg, #2dd4bf, #ffffff, #f3f4f6, #ffffff, #2dd4bf)",
                    "linear-gradient(45deg, #ffffff, #e2e8f0, #2dd4bf, #f3f4f6, #ffffff)"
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
                Subscription
              </motion.span>
            </TextGlow>. 
            <br />Infinite 
            <TextGlow glowColor="rgba(236, 72, 153, 0.9)" glowIntensity={1.2}>
              <motion.span 
                className="bg-clip-text text-transparent transition-all duration-300 hover:scale-105 inline-block"
                whileHover={{ scale: 1.05 }}
                animate={{
                  backgroundImage: [
                    "linear-gradient(45deg, #ffffff, #ffd6a5, #facc15, #ffb347, #ffffff)",
                    "linear-gradient(45deg, #ffd6a5, #facc15, #ffffff, #facc15, #ffd6a5)",
                    "linear-gradient(45deg, #facc15, #ffffff, #ffb347, #ffffff, #facc15)",
                    "linear-gradient(45deg, #ffffff, #ffd6a5, #facc15, #ffb347, #ffffff)"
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
                Possibilities
              </motion.span>
            </TextGlow>.
          </h1>
          <p className="text-neutral-300 text-lg max-w-2xl mx-auto mb-8">
            Get access to our complete suite of 9 powerful SaaS applications with a single subscription. 
            No hidden fees, no per-app pricing.
          </p>
          
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`text-sm ${!isYearly ? 'text-white' : 'text-neutral-400'}`}>Monthly</span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                isYearly ? 'bg-brand.violet' : 'bg-neutral-700'
              }`}
            >
              <div
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  isYearly ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm ${isYearly ? 'text-white' : 'text-neutral-400'}`}>
              Yearly <span className="text-brand.violet">(Save 17%)</span>
            </span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <TiltCard 
                className={`grad-border rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur p-8 relative ${
                  plan.popular ? 'ring-2 ring-brand.violet' : ''
                }`}
                intensity={15}
              >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-brand-gradient-strong text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <plan.icon className="h-8 w-8 text-brand.violet mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-white mb-2">{plan.name}</h3>
                <p className="text-neutral-400 text-sm mb-4">{plan.description}</p>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white">
                    ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-neutral-400 ml-2">
                    /{isYearly ? 'year' : 'month'}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-brand.violet mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

                <Link
                  href={plan.name === 'Enterprise' ? '/contact' : '/billing'}
                  className={`cta-glow w-full block text-center py-3 px-6 rounded-lg font-medium transition-all ${
                    plan.popular
                      ? 'bg-neutral-800/60 text-white hover:bg-neutral-700/60'
                      : 'border border-white/20 text-white hover:bg-white/5'
                  }`}
                >
                  {plan.cta}
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, amount: 0.3 }} 
          transition={{ duration: 0.5, delay: 0.4 }} 
          className="text-center mt-16"
        >
          <TiltCard 
            className="grad-border rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur p-8 max-w-4xl mx-auto" 
            intensity={10}
          >
            <h3 className="text-2xl font-semibold text-white mb-4">All Apps Included</h3>
            <p className="text-neutral-300 mb-6">
              Every subscription gives you full access to our complete suite of applications:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 text-sm">
              {[
                'ComplianceFlow', 'ClientShelf', 'CarbonGreen', 'Onboardly', 'Streamline',
                'MindGarden', 'LeadFlow', 'CodeToWave', 'Cymatrix'
              ].map((app, i) => (
                <div key={i} className="flex items-center gap-2 text-neutral-300">
                  <Check className="h-4 w-4 text-brand.violet" />
                  <span>{app}</span>
                </div>
              ))}
            </div>
          </TiltCard>
        </motion.div>
      </section>
    </div>
  );
}
