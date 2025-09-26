"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { 
  BookOpen, 
  HelpCircle, 
  FileText, 
  Shield, 
  ArrowRight,
  ExternalLink,
  Mail,
  MessageSquare,
  FileCheck,
  Lock,
  Server
} from "lucide-react";
import { TiltCard } from "@/components/tilt-card";
import { TextGlow } from "@/components/text-glow";

interface Product {
  name: string;
  icon: React.ComponentType<any>;
  color: string;
}

interface ResourceSection {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  content: string;
  actionText: string;
  actionHref: string;
}

const products: Product[] = [
  { name: "Leadflow", icon: ArrowRight, color: "text-blue-400" },
  { name: "ComplianceFlow", icon: Shield, color: "text-purple-400" },
  { name: "Onboardly", icon: FileCheck, color: "text-purple-400" },
  { name: "Streamline", icon: ArrowRight, color: "text-orange-400" },
  { name: "Mindgarden", icon: BookOpen, color: "text-pink-400" },
  { name: "ClientShelf", icon: FileText, color: "text-cyan-400" },
  { name: "CarbonGreen", icon: Shield, color: "text-purple-400" },
  { name: "CodeToWave", icon: ArrowRight, color: "text-indigo-400" },
  { name: "Cymatrix", icon: Lock, color: "text-red-400" },
];

const generateResourceSections = (productName: string): ResourceSection[] => [
  {
    icon: BookOpen,
    title: "📖 Documentation",
    description: `Learn how to get started with ${productName} in 3 easy steps`,
    content: `Comprehensive guides, API documentation, integration tutorials, and troubleshooting tips to help you maximize your ${productName} experience.`,
    actionText: "View Documentation",
    actionHref: "/billing"
  },
  {
    icon: HelpCircle,
    title: "🛟 Help & Support",
    description: "Get the help you need, when you need it",
    content: `Our dedicated support team is here to assist you. Access FAQs, submit tickets, or reach out directly for personalized assistance with ${productName}.`,
    actionText: "Get Support",
    actionHref: "/billing"
  },
  {
    icon: FileText,
    title: "⚖️ Terms & Conditions",
    description: `By using ${productName}, you agree to the following terms`,
    content: `Standard SaaS terms and conditions covering usage rights, data handling, service availability, and user responsibilities for ${productName}.`,
    actionText: "Read Terms",
    actionHref: "/billing"
  },
  {
    icon: Shield,
    title: "🔒 Privacy Policy",
    description: "We respect your privacy and only collect necessary data",
    content: `Our privacy policy outlines how we collect, use, and protect your data when using ${productName}, including GDPR and CCPA compliance measures.`,
    actionText: "Privacy Policy",
    actionHref: "/billing"
  }
];

const allProductsResourceSections: ResourceSection[] = [
  {
    icon: BookOpen,
    title: "📖 Complete Documentation Hub",
    description: "Access documentation for all Exzlr products",
    content: "Centralized documentation portal with guides, API references, integration tutorials, and troubleshooting resources for all Exzlr SaaS applications.",
    actionText: "Browse All Docs",
    actionHref: "/billing"
  },
  {
    icon: HelpCircle,
    title: "🛟 Unified Support Center",
    description: "One place for all your support needs",
    content: "Comprehensive support hub with FAQs, ticket system, live chat, and direct access to our technical team for all Exzlr products.",
    actionText: "Get Support",
    actionHref: "/billing"
  },
  {
    icon: Server,
    title: "🔐 Security & Compliance Deep Dive",
    description: "Comprehensive security architecture and compliance details",
    content: "Detailed security architecture diagrams, compliance certifications, data residency options by region, and penetration testing results for enterprise customers.",
    actionText: "View Security Details",
    actionHref: "/resources/security-compliance"
  },
  {
    icon: FileText,
    title: "⚖️ Master Terms & Conditions",
    description: "Terms governing all Exzlr services",
    content: "Complete terms and conditions covering usage rights, service level agreements, data handling policies, and user responsibilities across all Exzlr platforms.",
    actionText: "Read Master Terms",
    actionHref: "/billing"
  },
  {
    icon: Shield,
    title: "🔒 Comprehensive Privacy Policy",
    description: "Your privacy matters across all our services",
    content: "Detailed privacy policy covering data collection, processing, storage, and protection across all Exzlr products, with full GDPR and CCPA compliance.",
    actionText: "Privacy Policy",
    actionHref: "/billing"
  }
];

export function ResourcesPolicies() {
  const [activeTab, setActiveTab] = useState("All Products");

  const tabs = ["All Products", ...products.map(p => p.name)];
  const currentSections = activeTab === "All Products" 
    ? allProductsResourceSections 
    : generateResourceSections(activeTab);

  return (
    <section className="container-lux py-16">
      <motion.div 
        initial={{ opacity: 0, y: 10 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.3 }} 
        transition={{ duration: 0.5 }} 
        className="text-center mb-12"
      >
        <p className="text-sm uppercase tracking-[0.2em] text-neutral-400">Resources</p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-neutral-100">
          <TextGlow glowColor="rgba(255, 255, 255, 0.9)" glowIntensity={1.2}>
            <motion.span 
              className="bg-clip-text text-transparent transition-all duration-300 hover:scale-105 inline-block"
              whileHover={{ scale: 1.05 }}
              animate={{
                backgroundImage: [
                  "linear-gradient(45deg, #ffffff, #f3f4f6, #16a34a, #e2e8f0, #ffffff)",
                  "linear-gradient(45deg, #f3f4f6, #16a34a, #ffffff, #16a34a, #f3f4f6)",
                  "linear-gradient(45deg, #16a34a, #ffffff, #e2e8f0, #ffffff, #16a34a)",
                  "linear-gradient(45deg, #ffffff, #f3f4f6, #16a34a, #e2e8f0, #ffffff)"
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
              Resources & Policies
            </motion.span>
          </TextGlow>
        </h2>
        <p className="mt-2 text-neutral-400 max-w-2xl mx-auto">
          Access documentation, support, and legal resources for all Exzlr products in one centralized location.
        </p>
      </motion.div>

      {/* Tab Navigation */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-8"
      >
        <div className="flex flex-wrap justify-center gap-2 p-1 bg-neutral-900/50 rounded-xl border border-white/10 backdrop-blur">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeTab === tab
                  ? "bg-brand-gradient-strong text-white shadow-lg"
                  : "text-neutral-400 hover:text-white hover:bg-neutral-800/50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Content Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid md:grid-cols-2 gap-6"
      >
        {currentSections.map((section, i) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 * i }}
          >
            <TiltCard 
              className="grad-border rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur p-6 h-full relative overflow-hidden shadow-2xl" 
              intensity={10}
            >
              <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(217,70,239,0.12), transparent 40%)" }} />
              
              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-2 bg-brand-gradient-strong rounded-lg">
                    <section.icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-2">{section.title}</h3>
                    <p className="text-neutral-300 text-sm mb-3">{section.description}</p>
                  </div>
                </div>
                
                <p className="text-neutral-400 text-sm mb-4 leading-relaxed">
                  {section.content}
                </p>
                
                <a 
                  href={section.actionHref}
                  className="cta-glow button-hover inline-flex items-center gap-2 rounded-lg bg-neutral-800/60 text-white border border-white/20 px-4 py-2 text-sm font-medium hover:bg-neutral-700/60 transition-all duration-300"
                >
                  <span>{section.actionText}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>

      {/* Additional Resources */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-12"
      >
        <TiltCard 
          className="grad-border rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur p-8 text-center" 
          intensity={5}
        >
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(217,70,239,0.12), transparent 40%)" }} />
          
          <div className="relative z-10">
            <h3 className="text-2xl font-semibold text-white mb-4">Need More Help?</h3>
            <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
              Can't find what you're looking for? Our support team is always ready to help you get the most out of your Exzlr experience.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="/billing"
                className="cta-glow button-hover inline-flex items-center gap-2 rounded-lg bg-neutral-800/60 text-white border border-white/20 px-6 py-3 text-sm font-medium hover:bg-neutral-700/60 transition-all duration-300"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Support</span>
              </a>
              
              <a 
                href="/billing"
                className="cta-glow button-hover inline-flex items-center gap-2 rounded-lg bg-neutral-800/60 text-white border border-white/20 px-6 py-3 text-sm font-medium hover:bg-neutral-700/60 transition-all duration-300"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Live Chat</span>
              </a>
              
              <a 
                href="/billing"
                className="cta-glow button-hover inline-flex items-center gap-2 rounded-lg bg-neutral-800/60 text-white border border-white/20 px-6 py-3 text-sm font-medium hover:bg-neutral-700/60 transition-all duration-300"
              >
                <FileText className="h-4 w-4" />
                <span>Submit Ticket</span>
              </a>
            </div>
          </div>
        </TiltCard>
      </motion.div>
    </section>
  );
}
