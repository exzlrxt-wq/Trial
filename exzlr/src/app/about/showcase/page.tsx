"use client";

import { motion } from "framer-motion";
import { 
  Shield, Users, Leaf, UserCheck, Zap, Brain, TrendingUp, Code, Database,
  CheckCircle, X, ArrowRight, Link2, Workflow, FileText, Eye, Download,
  Layers, Network, GitBranch, Settings, BarChart3, Clock, Target
} from "lucide-react";
import Link from "next/link";
import { TiltCard } from "@/components/tilt-card";
import { TextGlow } from "@/components/text-glow";
import { useState } from "react";

const products = [
  { 
    icon: Shield, 
    name: "ComplianceFlow", 
    category: "Compliance & Security",
    features: ["Automated Audits", "Document Management", "Risk Assessment", "Regulatory Updates", "Compliance Reporting"]
  },
  { 
    icon: Users, 
    name: "ClientShelf", 
    category: "Client Management",
    features: ["Client Portal", "Document Sharing", "Communication Hub", "Project Tracking", "Billing Integration"]
  },
  { 
    icon: Leaf, 
    name: "CarbonGreen", 
    category: "Sustainability",
    features: ["Carbon Tracking", "Offset Management", "Sustainability Reports", "Green Analytics", "ESG Compliance"]
  },
  { 
    icon: UserCheck, 
    name: "Onboardly", 
    category: "HR & Operations",
    features: ["Automated Onboarding", "Task Management", "Document Collection", "Progress Tracking", "Compliance Checks"]
  },
  { 
    icon: Zap, 
    name: "Streamline", 
    category: "Operations",
    features: ["Dashboard Integration", "Workflow Automation", "Data Synchronization", "Process Optimization", "Performance Analytics"]
  },
  { 
    icon: Brain, 
    name: "MindGarden", 
    category: "Productivity",
    features: ["AI Brainstorming", "Idea Organization", "Project Planning", "Knowledge Management", "Collaboration Tools"]
  },
  { 
    icon: TrendingUp, 
    name: "LeadFlow", 
    category: "Sales & Marketing",
    features: ["Lead Capture", "Pipeline Management", "Automated Follow-ups", "CRM Integration", "Analytics Dashboard"]
  },
  { 
    icon: Code, 
    name: "CodeToWave", 
    category: "Development",
    features: ["CI/CD Pipelines", "Code Analysis", "Deployment Automation", "Quality Gates", "Performance Monitoring"]
  },
  { 
    icon: Database, 
    name: "Cymatrix", 
    category: "Cybersecurity",
    features: ["Threat Detection", "Vulnerability Scanning", "Security Monitoring", "Incident Response", "Compliance Reporting"]
  },
];

const integrationMap = [
  {
    from: "LeadFlow",
    to: "ClientShelf",
    type: "Lead Conversion",
    description: "Convert qualified leads into client accounts"
  },
  {
    from: "ClientShelf",
    to: "Onboardly",
    type: "Client Onboarding",
    description: "Automatically trigger onboarding workflows"
  },
  {
    from: "Onboardly",
    to: "ComplianceFlow",
    type: "Compliance Check",
    description: "Verify compliance requirements during onboarding"
  },
  {
    from: "Streamline",
    to: "CodeToWave",
    type: "Development Pipeline",
    description: "Trigger CI/CD workflows from operational events"
  },
  {
    from: "MindGarden",
    to: "LeadFlow",
    type: "Campaign Ideas",
    description: "Convert brainstormed ideas into marketing campaigns"
  },
  {
    from: "CarbonGreen",
    to: "ComplianceFlow",
    type: "ESG Reporting",
    description: "Integrate sustainability data with compliance reports"
  },
  {
    from: "Cymatrix",
    to: "Streamline",
    type: "Security Alerts",
    description: "Push security alerts to operational dashboard"
  },
  {
    from: "CodeToWave",
    to: "Cymatrix",
    type: "Security Scan",
    description: "Automatically scan deployments for vulnerabilities"
  }
];

const workflowExamples = [
  {
    title: "New Client Onboarding",
    steps: [
      { icon: Target, text: "Lead captured in LeadFlow", color: "text-blue-400" },
      { icon: ArrowRight, text: "Auto-convert to ClientShelf", color: "text-gray-400" },
      { icon: UserCheck, text: "Trigger Onboardly workflow", color: "text-green-400" },
      { icon: Shield, text: "Compliance verification", color: "text-purple-400" },
      { icon: CheckCircle, text: "Client activated", color: "text-emerald-400" }
    ]
  },
  {
    title: "Development to Production",
    steps: [
      { icon: Code, text: "Code committed", color: "text-blue-400" },
      { icon: ArrowRight, text: "CodeToWave CI/CD", color: "text-gray-400" },
      { icon: Database, text: "Cymatrix security scan", color: "text-red-400" },
      { icon: Zap, text: "Streamline deployment", color: "text-yellow-400" },
      { icon: BarChart3, text: "Performance monitoring", color: "text-green-400" }
    ]
  },
  {
    title: "Sustainability Reporting",
    steps: [
      { icon: Leaf, text: "CarbonGreen data collection", color: "text-green-400" },
      { icon: ArrowRight, text: "Data processing", color: "text-gray-400" },
      { icon: Shield, text: "ComplianceFlow validation", color: "text-purple-400" },
      { icon: FileText, text: "Report generation", color: "text-blue-400" },
      { icon: Eye, text: "Stakeholder sharing", color: "text-emerald-400" }
    ]
  }
];

const apiEndpoints = [
  {
    method: "GET",
    endpoint: "/api/v1/leads",
    description: "Retrieve all leads with filtering and pagination",
    example: "curl -H 'Authorization: Bearer token' https://api.exzlr.com/v1/leads?status=qualified"
  },
  {
    method: "POST",
    endpoint: "/api/v1/clients",
    description: "Create new client account",
    example: "curl -X POST -H 'Content-Type: application/json' -d '{\"name\":\"Acme Corp\"}' https://api.exzlr.com/v1/clients"
  },
  {
    method: "PUT",
    endpoint: "/api/v1/workflows/{id}/trigger",
    description: "Trigger automated workflow",
    example: "curl -X PUT https://api.exzlr.com/v1/workflows/onboard-client/trigger"
  },
  {
    method: "GET",
    endpoint: "/api/v1/analytics/dashboard",
    description: "Get dashboard analytics data",
    example: "curl -H 'Authorization: Bearer token' https://api.exzlr.com/v1/analytics/dashboard"
  }
];

export default function EnhancedProductShowcasePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProducts = selectedCategory 
    ? products.filter(p => p.category === selectedCategory)
    : products;

  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="min-h-screen">
      <section className="container-lux py-16">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, amount: 0.3 }} 
          transition={{ duration: 0.5 }} 
          className="text-center mb-16"
        >
          <h1 className="font-['ABeeZee'] text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight mb-6">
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
                Enhanced Product Showcase
              </motion.span>
            </TextGlow>
          </h1>
          <p className="text-neutral-300 max-w-3xl mx-auto text-lg">
            Explore our comprehensive suite of 9 integrated applications. Compare features, understand workflows, and discover how our ecosystem connects to power your business.
          </p>
        </motion.div>

        {/* Feature Comparison Matrix */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, amount: 0.2 }} 
          transition={{ duration: 0.6 }} 
          className="mb-20"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-semibold text-white mb-4">Feature Comparison Matrix</h2>
            <p className="text-neutral-400">Compare capabilities across all 9 applications</p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg border transition-all ${
                selectedCategory === null 
                  ? 'bg-brand.violet/20 border-brand.violet text-white' 
                  : 'bg-neutral-800/50 border-neutral-600 text-neutral-300 hover:border-neutral-500'
              }`}
            >
              All Categories
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg border transition-all ${
                  selectedCategory === category 
                    ? 'bg-brand.violet/20 border-brand.violet text-white' 
                    : 'bg-neutral-800/50 border-neutral-600 text-neutral-300 hover:border-neutral-500'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto">
            <TiltCard className="grad-border rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur p-6">
              <div className="min-w-[800px]">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-neutral-700">
                      <th className="text-left py-4 px-2 text-white font-medium">Application</th>
                      <th className="text-center py-4 px-2 text-white font-medium">AI Integration</th>
                      <th className="text-center py-4 px-2 text-white font-medium">Automation</th>
                      <th className="text-center py-4 px-2 text-white font-medium">Analytics</th>
                      <th className="text-center py-4 px-2 text-white font-medium">API Access</th>
                      <th className="text-center py-4 px-2 text-white font-medium">Mobile App</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product, index) => (
                      <motion.tr 
                        key={product.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="border-b border-neutral-800/50 hover:bg-neutral-800/30 transition-colors"
                      >
                        <td className="py-4 px-2">
                          <div className="flex items-center gap-3">
                            <product.icon className="h-5 w-5 text-brand.violet" />
                            <div>
                              <div className="font-medium text-white">{product.name}</div>
                              <div className="text-sm text-neutral-400">{product.category}</div>
                            </div>
                          </div>
                        </td>
                        <td className="text-center py-4 px-2">
                          <CheckCircle className="h-5 w-5 text-green-400 mx-auto" />
                        </td>
                        <td className="text-center py-4 px-2">
                          <CheckCircle className="h-5 w-5 text-green-400 mx-auto" />
                        </td>
                        <td className="text-center py-4 px-2">
                          <CheckCircle className="h-5 w-5 text-green-400 mx-auto" />
                        </td>
                        <td className="text-center py-4 px-2">
                          <CheckCircle className="h-5 w-5 text-green-400 mx-auto" />
                        </td>
                        <td className="text-center py-4 px-2">
                          <CheckCircle className="h-5 w-5 text-green-400 mx-auto" />
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TiltCard>
          </div>
        </motion.div>

        {/* Integration Ecosystem Map */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, amount: 0.2 }} 
          transition={{ duration: 0.6 }} 
          className="mb-20"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-semibold text-white mb-4">Integration Ecosystem Map</h2>
            <p className="text-neutral-400">See how our applications connect and work together</p>
          </div>

          <TiltCard className="grad-border rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur p-8">
            <div className="grid md:grid-cols-2 gap-6">
              {integrationMap.map((integration, index) => (
                <motion.div
                  key={`${integration.from}-${integration.to}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-lg bg-neutral-800/30 border border-neutral-700/50"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-brand.violet/20 flex items-center justify-center">
                      <Link2 className="h-6 w-6 text-brand.violet" />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-white">{integration.from}</span>
                      <ArrowRight className="h-4 w-4 text-neutral-400" />
                      <span className="font-medium text-white">{integration.to}</span>
                    </div>
                    <div className="text-sm text-brand.violet font-medium mb-1">{integration.type}</div>
                    <div className="text-sm text-neutral-400">{integration.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </TiltCard>
        </motion.div>

        {/* Workflow Automation Examples */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, amount: 0.2 }} 
          transition={{ duration: 0.6 }} 
          className="mb-20"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-semibold text-white mb-4">Workflow Automation Examples</h2>
            <p className="text-neutral-400">Visual diagrams showing automated workflows across applications</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {workflowExamples.map((workflow, index) => (
              <motion.div
                key={workflow.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <TiltCard className="grad-border rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur p-6 h-full">
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                    <Workflow className="h-5 w-5 text-brand.violet" />
                    {workflow.title}
                  </h3>
                  <div className="space-y-3">
                    {workflow.steps.map((step, stepIndex) => (
                      <div key={stepIndex} className="flex items-center gap-3">
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center ${step.color}`}>
                          <step.icon className="h-4 w-4" />
                        </div>
                        <span className="text-sm text-neutral-300">{step.text}</span>
                        {stepIndex < workflow.steps.length - 1 && (
                          <div className="ml-auto">
                            <ArrowRight className="h-4 w-4 text-neutral-500" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* API Documentation Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, amount: 0.2 }} 
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-semibold text-white mb-4">API Documentation Preview</h2>
            <p className="text-neutral-400">Explore our comprehensive API endpoints and integration capabilities</p>
          </div>

          <TiltCard className="grad-border rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur p-8">
            <div className="space-y-6">
              {apiEndpoints.map((endpoint, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="border border-neutral-700/50 rounded-lg p-4 bg-neutral-800/30"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`px-2 py-1 rounded text-xs font-mono font-semibold ${
                      endpoint.method === 'GET' ? 'bg-green-500/20 text-green-400' :
                      endpoint.method === 'POST' ? 'bg-blue-500/20 text-blue-400' :
                      endpoint.method === 'PUT' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {endpoint.method}
                    </span>
                    <code className="text-white font-mono text-sm">{endpoint.endpoint}</code>
                  </div>
                  <p className="text-neutral-300 text-sm mb-3">{endpoint.description}</p>
                  <div className="bg-neutral-900/50 rounded p-3 border border-neutral-700/50">
                    <code className="text-neutral-400 text-xs font-mono">{endpoint.example}</code>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <motion.div
                whileHover={{ 
                  scale: 1.05,
                  y: -6,
                  boxShadow: "0 25px 50px rgba(139, 92, 246, 0.4), 0 0 30px rgba(236, 72, 153, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative inline-block"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-brand.violet/30 via-brand.pink/30 to-brand.violet/30 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Link href="/api-docs" className="relative cta-glow button-hover inline-flex items-center gap-3 rounded-xl border border-gradient-to-r from-brand.violet/40 to-brand.pink/40 bg-gradient-to-r from-brand.violet/25 via-brand.pink/25 to-brand.violet/25 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white hover:border-brand.violet/60 hover:from-brand.violet/35 hover:via-brand.pink/35 hover:to-brand.violet/35 transition-all duration-300 shadow-2xl hover:shadow-3xl">
                  <TextGlow glowColor="rgba(255, 255, 255, 0.9)" glowIntensity={1.8}>
                    <span>View Full API Documentation</span>
                  </TextGlow>
                  <motion.div
                    whileHover={{ x: 3, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <FileText className="h-5 w-5" />
                  </motion.div>
                </Link>
              </motion.div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, amount: 0.2 }} 
          transition={{ duration: 0.6 }} 
          className="text-center mt-16"
        >
          <TiltCard className="grad-border rounded-2xl border border-white/10 bg-gradient-to-r from-brand.violet/10 via-brand.pink/10 to-brand.violet/10 backdrop-blur p-8">
            <h3 className="text-2xl font-semibold text-white mb-4">Ready to Experience the Full Ecosystem?</h3>
            <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
              Get access to all 9 applications and see how they work together to transform your business operations.
            </p>
            <motion.div
              whileHover={{ 
                scale: 1.05,
                y: -6,
                boxShadow: "0 25px 50px rgba(139, 92, 246, 0.4), 0 0 30px rgba(236, 72, 153, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative inline-block"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-brand.violet/30 via-brand.pink/30 to-brand.violet/30 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Link href="/billing" className="relative cta-glow button-hover inline-flex items-center gap-3 rounded-xl border border-gradient-to-r from-brand.violet/40 to-brand.pink/40 bg-gradient-to-r from-brand.violet/25 via-brand.pink/25 to-brand.violet/25 backdrop-blur-sm px-10 py-5 text-lg font-semibold text-white hover:border-brand.violet/60 hover:from-brand.violet/35 hover:via-brand.pink/35 hover:to-brand.violet/35 transition-all duration-300 shadow-2xl hover:shadow-3xl">
                <TextGlow glowColor="rgba(255, 255, 255, 0.9)" glowIntensity={1.8}>
                  <span>Start Your Free Trial</span>
                </TextGlow>
                <motion.div
                  whileHover={{ x: 3, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <ArrowRight className="h-5 w-5" />
                </motion.div>
              </Link>
            </motion.div>
          </TiltCard>
        </motion.div>
      </section>
    </div>
  );
}
