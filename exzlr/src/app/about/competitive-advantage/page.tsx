"use client";

import { motion } from "framer-motion";
import { TrendingUp, DollarSign, Clock, Headphones, CheckCircle, XCircle, ArrowRight, Shield, Zap, Users, Target, Award } from "lucide-react";
import { TiltCard } from "@/components/tilt-card";
import { TextGlow } from "@/components/text-glow";

export default function CompetitiveAdvantagePage() {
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
            Competitive Advantage
          </motion.span>
        </TextGlow>
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 8 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.45, delay: 0.05 }} 
        className="mt-4 text-neutral-300 max-w-3xl"
      >
        Discover why leading companies choose EXZLR over competitors. Our comprehensive platform delivers superior value, 
        faster implementation, and unmatched support quality that drives real business results.
      </motion.p>

      {/* Why Choose Us Section */}
      <motion.div 
        initial={{ opacity: 0, y: 8 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5, delay: 0.1 }} 
        className="mt-12"
      >
        <h2 className="text-3xl font-semibold text-white mb-8 flex items-center gap-3">
          <Target className="h-8 w-8 text-brand.violet" />
          Why Choose Us Over Competitors
        </h2>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Shield,
              title: "Enterprise-Grade Security",
              description: "SOC 2 Type II certified with end-to-end encryption, while competitors offer basic security measures",
              advantage: "Advanced threat protection"
            },
            {
              icon: Zap,
              title: "Lightning-Fast Performance",
              description: "Sub-100ms response times with 99.99% uptime SLA, outperforming industry averages",
              advantage: "Superior speed & reliability"
            },
            {
              icon: Users,
              title: "Unified Team Experience",
              description: "Single platform eliminates context switching and reduces training time by 70%",
              advantage: "Seamless collaboration"
            },
            {
              icon: TrendingUp,
              title: "AI-Powered Insights",
              description: "Advanced analytics and predictive capabilities that competitors lack",
              advantage: "Data-driven decisions"
            },
            {
              icon: Award,
              title: "Industry Recognition",
              description: "Winner of Best SaaS Platform 2024, trusted by Fortune 500 companies",
              advantage: "Proven track record"
            },
            {
              icon: DollarSign,
              title: "Transparent Pricing",
              description: "No hidden fees or surprise charges, unlike competitors with complex pricing tiers",
              advantage: "Predictable costs"
            }
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ scale: 1.02 }}
            >
              <TiltCard 
                className="grad-border p-6 rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur relative overflow-hidden h-full" 
                intensity={15}
              >
                <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(500px circle at var(--mx,50%) var(--my,50%), rgba(99,102,241,0.12), transparent 40%)" }} />
                <feature.icon className="h-6 w-6 text-brand.violet" />
                <h3 className="mt-3 font-medium text-white">{feature.title}</h3>
                <p className="mt-2 text-sm text-neutral-400 leading-relaxed">{feature.description}</p>
                <div className="mt-3 px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full inline-block">
                  <span className="text-xs font-medium text-green-400">{feature.advantage}</span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Total Cost of Ownership Analysis */}
      <motion.div 
        initial={{ opacity: 0, y: 8 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.2 }} 
        transition={{ duration: 0.5 }} 
        className="mt-16"
      >
        <h2 className="text-3xl font-semibold text-white mb-8 flex items-center gap-3">
          <DollarSign className="h-8 w-8 text-green-400" />
          Total Cost of Ownership Analysis
        </h2>
        
        <TiltCard 
          className="grad-border p-8 rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur" 
          intensity={10}
        >
          <div className="grid gap-8 md:grid-cols-2">
            {/* EXZLR TCO */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-400" />
                EXZLR Platform
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-neutral-300">Monthly Subscription</span>
                  <span className="text-white font-medium">$299</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-neutral-300">Implementation</span>
                  <span className="text-white font-medium">$0</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-neutral-300">Training & Support</span>
                  <span className="text-white font-medium">$0</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-neutral-300">Integration Costs</span>
                  <span className="text-white font-medium">$0</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-neutral-300">Maintenance</span>
                  <span className="text-white font-medium">$0</span>
                </div>
                <div className="flex justify-between items-center py-2 bg-green-500/10 rounded-lg px-3 py-2">
                  <span className="text-green-400 font-semibold">Total Monthly TCO</span>
                  <span className="text-green-400 font-bold text-lg">$299</span>
                </div>
              </div>
            </div>

            {/* Competitors TCO */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <XCircle className="h-5 w-5 text-red-400" />
                Multiple Competitor Tools
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-neutral-300">9 Separate Subscriptions</span>
                  <span className="text-white font-medium">$891</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-neutral-300">Implementation (63 days)</span>
                  <span className="text-white font-medium">$15,750</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-neutral-300">Training & Support</span>
                  <span className="text-white font-medium">$2,400</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-neutral-300">Integration Costs</span>
                  <span className="text-white font-medium">$5,000</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-neutral-300">Maintenance</span>
                  <span className="text-white font-medium">$1,200</span>
                </div>
                <div className="flex justify-between items-center py-2 bg-red-500/10 rounded-lg px-3 py-2">
                  <span className="text-red-400 font-semibold">Total Monthly TCO</span>
                  <span className="text-red-400 font-bold text-lg">$1,091</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 p-6 bg-gradient-to-r from-green-500/10 to-brand.violet/10 rounded-xl border border-green-500/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">$792/month saved</div>
              <div className="text-lg text-white mb-1">$9,504 annually</div>
              <div className="text-sm text-neutral-400">72% cost reduction with EXZLR</div>
            </div>
          </div>
        </TiltCard>
      </motion.div>

      {/* Implementation Timeline Comparison */}
      <motion.div 
        initial={{ opacity: 0, y: 8 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.2 }} 
        transition={{ duration: 0.5 }} 
        className="mt-16"
      >
        <h2 className="text-3xl font-semibold text-white mb-8 flex items-center gap-3">
          <Clock className="h-8 w-8 text-brand.violet" />
          Implementation Timeline vs. Competitors
        </h2>
        
        <div className="grid gap-6 md:grid-cols-2">
          {/* EXZLR Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
          >
            <TiltCard 
              className="grad-border p-6 rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur relative overflow-hidden" 
              intensity={15}
            >
              <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(500px circle at var(--mx,50%) var(--my,50%), rgba(34,197,94,0.12), transparent 40%)" }} />
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-400" />
                EXZLR Implementation
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-white font-medium">Day 1: Platform Setup</div>
                    <div className="text-sm text-neutral-400">Automated provisioning and configuration</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-white font-medium">Day 2-3: Data Migration</div>
                    <div className="text-sm text-neutral-400">Automated import from existing tools</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-white font-medium">Day 4-5: Team Training</div>
                    <div className="text-sm text-neutral-400">Comprehensive onboarding program</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-white font-medium">Day 6-7: Go Live</div>
                    <div className="text-sm text-neutral-400">Full production deployment</div>
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">7 Days</div>
                  <div className="text-sm text-neutral-400">Total Implementation Time</div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Competitors Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <TiltCard 
              className="grad-border p-6 rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur relative overflow-hidden" 
              intensity={15}
            >
              <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(500px circle at var(--mx,50%) var(--my,50%), rgba(239,68,68,0.12), transparent 40%)" }} />
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <XCircle className="h-5 w-5 text-red-400" />
                Multiple Competitor Tools
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-white font-medium">Week 1-2: Tool Selection</div>
                    <div className="text-sm text-neutral-400">Research and evaluate 9 different platforms</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-white font-medium">Week 3-6: Individual Setup</div>
                    <div className="text-sm text-neutral-400">7 days per tool × 9 tools = 63 days</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-white font-medium">Week 7-8: Integration</div>
                    <div className="text-sm text-neutral-400">Custom API development and testing</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-white font-medium">Week 9-10: Training</div>
                    <div className="text-sm text-neutral-400">Separate training for each tool</div>
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-red-500/10 rounded-lg border border-red-500/20">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-400">70 Days</div>
                  <div className="text-sm text-neutral-400">Total Implementation Time</div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
        
        <div className="mt-8 p-6 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-xl border border-brand.violet/20">
          <div className="text-center">
            <div className="text-3xl font-bold text-brand.violet mb-2">10x Faster</div>
            <div className="text-lg text-white mb-1">63 days saved</div>
            <div className="text-sm text-neutral-400">Get to market 9 weeks sooner with EXZLR</div>
          </div>
        </div>
      </motion.div>

      {/* Support Quality Comparison */}
      <motion.div 
        initial={{ opacity: 0, y: 8 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.2 }} 
        transition={{ duration: 0.5 }} 
        className="mt-16"
      >
        <h2 className="text-3xl font-semibold text-white mb-8 flex items-center gap-3">
          <Headphones className="h-8 w-8 text-brand.pink" />
          Support Quality Comparison
        </h2>
        
        <div className="grid gap-6 md:grid-cols-2">
          {/* EXZLR Support */}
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
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-400" />
                EXZLR Support
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-white font-medium">24/7 Dedicated Support</div>
                    <div className="text-sm text-neutral-400">Always-on expert assistance</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-white font-medium">Average Response: 2 minutes</div>
                    <div className="text-sm text-neutral-400">Industry-leading response times</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-white font-medium">Single Point of Contact</div>
                    <div className="text-sm text-neutral-400">One team handles all your needs</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-white font-medium">Proactive Monitoring</div>
                    <div className="text-sm text-neutral-400">We catch issues before you do</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-white font-medium">99.9% Resolution Rate</div>
                    <div className="text-sm text-neutral-400">Issues resolved on first contact</div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Competitors Support */}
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
              <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(500px circle at var(--mx,50%) var(--my,50%), rgba(239,68,68,0.12), transparent 40%)" }} />
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <XCircle className="h-5 w-5 text-red-400" />
                Competitor Support
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-white font-medium">Business Hours Only</div>
                    <div className="text-sm text-neutral-400">Limited support availability</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-white font-medium">Average Response: 24+ hours</div>
                    <div className="text-sm text-neutral-400">Slow ticket-based system</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-white font-medium">Multiple Support Teams</div>
                    <div className="text-sm text-neutral-400">Different contacts for each tool</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-white font-medium">Reactive Support</div>
                    <div className="text-sm text-neutral-400">Only help when you ask</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-white font-medium">65% Resolution Rate</div>
                    <div className="text-sm text-neutral-400">Issues often require escalation</div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div 
        initial={{ opacity: 0, y: 8 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.2 }} 
        transition={{ duration: 0.5, delay: 0.1 }} 
        className="mt-16 text-center"
      >
        <TiltCard 
          className="grad-border p-8 rounded-2xl border border-white/10 bg-gradient-to-r from-brand.violet/10 via-brand.pink/10 to-brand.violet/10 backdrop-blur" 
          intensity={10}
        >
          <h3 className="text-2xl font-semibold text-white mb-4">Ready to Experience the EXZLR Advantage?</h3>
          <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
            Join thousands of companies that have chosen EXZLR for superior performance, 
            faster implementation, and unmatched support quality.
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
              Start Your Free Trial
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </TiltCard>
      </motion.div>
    </section>
  );
}
