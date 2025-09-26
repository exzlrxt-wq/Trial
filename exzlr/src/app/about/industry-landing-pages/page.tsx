"use client";

import { motion } from "framer-motion";
import { 
  Heart, 
  DollarSign, 
  ShoppingCart, 
  Building2, 
  GraduationCap, 
  Factory, 
  Shield, 
  Users, 
  Zap, 
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Target,
  Lock,
  FileText,
  BarChart3
} from "lucide-react";
import { TiltCard } from "@/components/tilt-card";
import { TextGlow } from "@/components/text-glow";
import Link from "next/link";

const industries = [
  {
    icon: Heart,
    name: "Healthcare",
    color: "from-red-500/20 to-pink-500/20",
    borderColor: "border-red-500/30",
    description: "HIPAA-compliant solutions for patient data management, telemedicine, and clinical workflows.",
    features: [
      "HIPAA Compliance & Audit Trails",
      "Patient Data Encryption",
      "Telemedicine Integration",
      "Clinical Workflow Automation",
      "Medical Device Connectivity",
      "Prescription Management"
    ],
    useCases: [
      "Electronic Health Records (EHR)",
      "Telemedicine Platforms",
      "Medical Practice Management",
      "Clinical Trial Management",
      "Pharmacy Management",
      "Healthcare Analytics"
    ],
    compliance: ["HIPAA", "FDA 21 CFR Part 11", "SOC 2 Type II", "ISO 27001"]
  },
  {
    icon: DollarSign,
    name: "Finance",
    color: "from-green-500/20 to-emerald-500/20",
    borderColor: "border-green-500/30",
    description: "Bank-grade security and compliance for financial services, trading platforms, and fintech solutions.",
    features: [
      "PCI DSS Compliance",
      "Real-time Fraud Detection",
      "Multi-factor Authentication",
      "Transaction Monitoring",
      "Risk Assessment Tools",
      "Regulatory Reporting"
    ],
    useCases: [
      "Digital Banking Platforms",
      "Investment Management",
      "Payment Processing",
      "Cryptocurrency Exchanges",
      "Insurance Platforms",
      "Financial Analytics"
    ],
    compliance: ["PCI DSS", "SOX", "Basel III", "MiFID II", "GDPR"]
  },
  {
    icon: ShoppingCart,
    name: "E-commerce",
    color: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/30",
    description: "Scalable e-commerce solutions with advanced analytics, inventory management, and customer experience optimization.",
    features: [
      "Multi-channel Integration",
      "Inventory Management",
      "Customer Analytics",
      "Payment Gateway Integration",
      "Order Fulfillment Automation",
      "Personalization Engine"
    ],
    useCases: [
      "Online Marketplaces",
      "B2B E-commerce Platforms",
      "Subscription Services",
      "Mobile Commerce Apps",
      "Cross-border E-commerce",
      "Omnichannel Retail"
    ],
    compliance: ["PCI DSS", "GDPR", "CCPA", "ADA Compliance"]
  },
  {
    icon: Building2,
    name: "Real Estate",
    color: "from-purple-500/20 to-violet-500/20",
    borderColor: "border-purple-500/30",
    description: "Property management, CRM, and transaction platforms with integrated compliance and document management.",
    features: [
      "Property Portfolio Management",
      "CRM & Lead Management",
      "Document Management",
      "Transaction Tracking",
      "Market Analytics",
      "Virtual Tour Integration"
    ],
    useCases: [
      "Property Management Platforms",
      "Real Estate CRM",
      "Commercial Real Estate",
      "Property Investment Tools",
      "Real Estate Marketplaces",
      "Property Analytics"
    ],
    compliance: ["RESPA", "Fair Housing Act", "State Real Estate Laws", "GDPR"]
  },
  {
    icon: GraduationCap,
    name: "Education",
    color: "from-orange-500/20 to-amber-500/20",
    borderColor: "border-orange-500/30",
    description: "Learning management systems, student information systems, and educational analytics with FERPA compliance.",
    features: [
      "Learning Management System",
      "Student Information System",
      "Assessment & Grading",
      "Parent Portal Integration",
      "Educational Analytics",
      "Content Management"
    ],
    useCases: [
      "K-12 School Management",
      "Higher Education Platforms",
      "Online Learning Platforms",
      "Corporate Training",
      "Educational Assessment",
      "Student Lifecycle Management"
    ],
    compliance: ["FERPA", "COPPA", "ADA Compliance", "State Education Laws"]
  },
  {
    icon: Factory,
    name: "Manufacturing",
    color: "from-gray-500/20 to-slate-500/20",
    borderColor: "border-gray-500/30",
    description: "IoT integration, supply chain management, and quality control systems for modern manufacturing operations.",
    features: [
      "IoT Device Integration",
      "Supply Chain Management",
      "Quality Control Systems",
      "Production Planning",
      "Equipment Maintenance",
      "Environmental Monitoring"
    ],
    useCases: [
      "Smart Manufacturing",
      "Supply Chain Optimization",
      "Quality Management",
      "Predictive Maintenance",
      "Inventory Management",
      "Manufacturing Analytics"
    ],
    compliance: ["ISO 9001", "ISO 14001", "OSHA", "FDA Manufacturing"]
  }
];

export default function IndustryLandingPagesPage() {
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
            Industry Solutions
          </motion.span>
        </TextGlow>
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 8 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.45, delay: 0.05 }} 
        className="mt-4 text-neutral-300 max-w-4xl text-lg"
      >
        Tailored solutions for every industry. Our platform adapts to your sector's unique requirements, 
        compliance needs, and business processes with industry-specific features and configurations.
      </motion.p>

      {/* Industry Grid */}
      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {industries.map((industry, i) => (
          <motion.div
            key={industry.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <TiltCard 
              className={`grad-border p-8 rounded-2xl border ${industry.borderColor} bg-neutral-900/50 backdrop-blur relative overflow-hidden`}
              intensity={15}
            >
              <div className={`absolute inset-0 pointer-events-none bg-gradient-to-br ${industry.color} opacity-30`} />
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${industry.color} border ${industry.borderColor}`}>
                    <industry.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{industry.name}</h3>
                </div>
                
                <p className="text-neutral-300 mb-6 leading-relaxed">
                  {industry.description}
                </p>

                {/* Key Features */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-neutral-200 mb-3 flex items-center gap-2">
                    <Zap className="h-4 w-4 text-brand.violet" />
                    Key Features
                  </h4>
                  <ul className="space-y-2">
                    {industry.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-neutral-400">
                        <CheckCircle className="h-3 w-3 text-green-400 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Compliance */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-neutral-200 mb-3 flex items-center gap-2">
                    <Shield className="h-4 w-4 text-brand.violet" />
                    Compliance
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {industry.compliance.slice(0, 2).map((comp, idx) => (
                      <span 
                        key={idx}
                        className="px-2 py-1 text-xs bg-neutral-800/50 text-neutral-300 rounded-md border border-neutral-700"
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-sm font-medium text-brand.violet hover:text-brand.pink transition-colors duration-300"
                  >
                    Learn More
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </motion.div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Industry Use Cases Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.2 }} 
        transition={{ duration: 0.6 }} 
        className="mt-20"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Industry Use Cases</h2>
          <p className="text-neutral-300 max-w-2xl mx-auto">
            Discover how our platform transforms operations across different industries with 
            specialized workflows and compliance frameworks.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, i) => (
            <motion.div
              key={`use-cases-${industry.name}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <TiltCard 
                className="grad-border p-6 rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur"
                intensity={10}
              >
                <div className="flex items-center gap-3 mb-4">
                  <industry.icon className="h-5 w-5 text-brand.violet" />
                  <h3 className="font-semibold text-white">{industry.name}</h3>
                </div>
                
                <ul className="space-y-2">
                  {industry.useCases.map((useCase, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-neutral-400">
                      <Target className="h-3 w-3 text-brand.violet flex-shrink-0" />
                      {useCase}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Compliance & Security Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.2 }} 
        transition={{ duration: 0.6 }} 
        className="mt-20"
      >
        <TiltCard 
          className="grad-border p-8 rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur"
          intensity={10}
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">Compliance & Security</h2>
            <p className="text-neutral-300 max-w-3xl mx-auto">
              Built with enterprise-grade security and compliance at its core. 
              We ensure your industry's regulatory requirements are met from day one.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="p-4 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 mb-4 inline-block">
                <Shield className="h-8 w-8 text-green-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">Security First</h3>
              <p className="text-sm text-neutral-400">
                End-to-end encryption, zero-trust architecture, and continuous security monitoring.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 mb-4 inline-block">
                <FileText className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">Compliance Ready</h3>
              <p className="text-sm text-neutral-400">
                Pre-configured compliance frameworks for HIPAA, PCI DSS, GDPR, and more.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500/20 to-violet-500/20 border border-purple-500/30 mb-4 inline-block">
                <BarChart3 className="h-8 w-8 text-purple-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">Audit Trails</h3>
              <p className="text-sm text-neutral-400">
                Comprehensive logging and audit trails for regulatory compliance and reporting.
              </p>
            </motion.div>
          </div>
        </TiltCard>
      </motion.div>

      {/* CTA Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.2 }} 
        transition={{ duration: 0.6 }} 
        className="mt-20 text-center"
      >
        <TiltCard 
          className="grad-border p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-brand.violet/10 to-brand.pink/10 backdrop-blur"
          intensity={10}
        >
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Industry?</h2>
          <p className="text-neutral-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how our industry-specific solutions can address your unique challenges 
            and compliance requirements.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-brand.violet to-brand.pink text-white font-medium rounded-lg hover:shadow-lg hover:shadow-brand.violet/25 transition-all duration-300"
              >
                Schedule Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/billing"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white font-medium rounded-lg hover:bg-white/5 transition-all duration-300"
              >
                View Pricing
                <TrendingUp className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </TiltCard>
      </motion.div>
    </section>
  );
}
