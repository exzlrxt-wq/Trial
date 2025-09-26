"use client";

import { motion } from "framer-motion";
import { Calculator, DollarSign, Clock, TrendingUp, Users, Zap, CheckCircle, ArrowRight } from "lucide-react";
import { TiltCard } from "@/components/tilt-card";
import { TextGlow } from "@/components/text-glow";
import { useState } from "react";

export default function ROICalculatorPage() {
  const [teamSize, setTeamSize] = useState(10);
  const [monthlyUsage, setMonthlyUsage] = useState(1000);
  const [currentTools, setCurrentTools] = useState(5);

  // Calculate savings
  const individualToolCost = 99; // Average cost per tool per month
  const exzlrCost = 299; // Monthly cost for exzlr platform
  const totalIndividualCost = currentTools * individualToolCost;
  const monthlySavings = totalIndividualCost - exzlrCost;
  const annualSavings = monthlySavings * 12;
  const roiPercentage = ((annualSavings / (exzlrCost * 12)) * 100).toFixed(1);

  // Time to value calculation
  const implementationTime = Math.max(1, Math.ceil(teamSize / 5)); // Days
  const traditionalImplementationTime = currentTools * 7; // 7 days per tool
  const timeSaved = traditionalImplementationTime - implementationTime;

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
            ROI Calculator
          </motion.span>
        </TextGlow>
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 8 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.45, delay: 0.05 }} 
        className="mt-4 text-neutral-300 max-w-3xl"
      >
        Calculate your potential savings and ROI by consolidating multiple tools into our unified platform. 
        See how much you can save compared to buying 9 separate tools.
      </motion.p>

      {/* Calculator Inputs */}
      <motion.div 
        initial={{ opacity: 0, y: 8 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5, delay: 0.1 }} 
        className="mt-10"
      >
        <TiltCard 
          className="grad-border p-8 rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur" 
          intensity={10}
        >
          <div className="grid gap-6 md:grid-cols-3">
            {/* Team Size Input */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-neutral-200">
                <Users className="h-4 w-4 text-brand.violet" />
                Team Size
              </label>
              <input
                type="range"
                min="1"
                max="100"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full h-2 bg-neutral-700 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="text-center">
                <span className="text-2xl font-bold text-white">{teamSize}</span>
                <span className="text-sm text-neutral-400 ml-1">people</span>
              </div>
            </div>

            {/* Current Tools Input */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-neutral-200">
                <Calculator className="h-4 w-4 text-brand.violet" />
                Current Tools
              </label>
              <input
                type="range"
                min="1"
                max="9"
                value={currentTools}
                onChange={(e) => setCurrentTools(Number(e.target.value))}
                className="w-full h-2 bg-neutral-700 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="text-center">
                <span className="text-2xl font-bold text-white">{currentTools}</span>
                <span className="text-sm text-neutral-400 ml-1">tools</span>
              </div>
            </div>

            {/* Monthly Usage Input */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-neutral-200">
                <TrendingUp className="h-4 w-4 text-brand.violet" />
                Monthly Usage
              </label>
              <input
                type="range"
                min="100"
                max="10000"
                step="100"
                value={monthlyUsage}
                onChange={(e) => setMonthlyUsage(Number(e.target.value))}
                className="w-full h-2 bg-neutral-700 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="text-center">
                <span className="text-2xl font-bold text-white">{monthlyUsage.toLocaleString()}</span>
                <span className="text-sm text-neutral-400 ml-1">operations</span>
              </div>
            </div>
          </div>
        </TiltCard>
      </motion.div>

      {/* Results Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {/* Cost Savings Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          whileHover={{ scale: 1.02 }}
        >
          <TiltCard 
            className="grad-border p-6 rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur relative overflow-hidden" 
            intensity={15}
          >
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(500px circle at var(--mx,50%) var(--my,50%), rgba(34,197,94,0.12), transparent 40%)" }} />
            <DollarSign className="h-6 w-6 text-green-400" />
            <h3 className="mt-3 font-medium text-white">Cost Savings</h3>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-400">Current Tools Cost:</span>
                <span className="text-white">${totalIndividualCost.toLocaleString()}/mo</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-neutral-400">EXZLR Platform:</span>
                <span className="text-white">${exzlrCost}/mo</span>
              </div>
              <div className="border-t border-white/10 pt-2 mt-2">
                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-green-400">Monthly Savings:</span>
                  <span className="text-green-400">${monthlySavings.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-lg font-semibold mt-1">
                  <span className="text-green-400">Annual Savings:</span>
                  <span className="text-green-400">${annualSavings.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Time-to-Value Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          whileHover={{ scale: 1.02 }}
        >
          <TiltCard 
            className="grad-border p-6 rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur relative overflow-hidden" 
            intensity={15}
          >
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(500px circle at var(--mx,50%) var(--my,50%), rgba(99,102,241,0.12), transparent 40%)" }} />
            <Clock className="h-6 w-6 text-brand.violet" />
            <h3 className="mt-3 font-medium text-white">Time-to-Value</h3>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-400">Traditional Setup:</span>
                <span className="text-white">{traditionalImplementationTime} days</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-neutral-400">EXZLR Setup:</span>
                <span className="text-white">{implementationTime} days</span>
              </div>
              <div className="border-t border-white/10 pt-2 mt-2">
                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-brand.violet">Time Saved:</span>
                  <span className="text-brand.violet">{timeSaved} days</span>
                </div>
                <div className="text-xs text-neutral-400 mt-1">
                  Faster implementation = quicker ROI
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* ROI Projection */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          whileHover={{ scale: 1.02 }}
        >
          <TiltCard 
            className="grad-border p-6 rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur relative overflow-hidden" 
            intensity={15}
          >
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(500px circle at var(--mx,50%) var(--my,50%), rgba(236,72,153,0.12), transparent 40%)" }} />
            <TrendingUp className="h-6 w-6 text-brand.pink" />
            <h3 className="mt-3 font-medium text-white">ROI Projection</h3>
            <div className="mt-4 space-y-2">
              <div className="text-center">
                <div className="text-3xl font-bold text-brand.pink">{roiPercentage}%</div>
                <div className="text-sm text-neutral-400">Annual ROI</div>
              </div>
              <div className="border-t border-white/10 pt-2 mt-2">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-400">Payback Period:</span>
                  <span className="text-white">{Math.ceil((exzlrCost * 12) / annualSavings * 12)} months</span>
                </div>
                <div className="text-xs text-neutral-400 mt-1">
                  Based on team size and usage
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>

      {/* Benefits Section */}
      <motion.div 
        initial={{ opacity: 0, y: 8 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.2 }} 
        transition={{ duration: 0.5 }} 
        className="mt-12"
      >
        <TiltCard 
          className="grad-border p-8 rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur" 
          intensity={10}
        >
          <h3 className="font-medium text-neutral-100 mb-6">Why Choose EXZLR?</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <div className="font-medium text-white">Unified Platform</div>
                <div className="text-sm text-neutral-400">Replace 9 separate tools with one integrated solution</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <div className="font-medium text-white">Faster Implementation</div>
                <div className="text-sm text-neutral-400">Deploy in days, not weeks or months</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <div className="font-medium text-white">Reduced Complexity</div>
                <div className="text-sm text-neutral-400">Single login, unified billing, consistent UX</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <div className="font-medium text-white">Better Integration</div>
                <div className="text-sm text-neutral-400">Seamless data flow between all tools</div>
              </div>
            </div>
          </div>
        </TiltCard>
      </motion.div>

      {/* CTA Section */}
      <motion.div 
        initial={{ opacity: 0, y: 8 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.2 }} 
        transition={{ duration: 0.5, delay: 0.1 }} 
        className="mt-12 text-center"
      >
        <TiltCard 
          className="grad-border p-8 rounded-2xl border border-white/10 bg-gradient-to-r from-brand.violet/10 via-brand.pink/10 to-brand.violet/10 backdrop-blur" 
          intensity={10}
        >
          <h3 className="text-2xl font-semibold text-white mb-4">Ready to Start Saving?</h3>
          <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
            Join thousands of companies already saving money and time with our unified platform. 
            Get started today and see the ROI for yourself.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <a
              href="/billing"
              className="inline-flex items-center gap-2 px-6 py-3 text-white bg-gradient-to-r from-brand.violet to-brand.pink rounded-lg hover:shadow-lg hover:shadow-brand.violet/25 transition-all duration-300 border border-white/10"
            >
              Get Started Today
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </TiltCard>
      </motion.div>
    </section>
  );
}
