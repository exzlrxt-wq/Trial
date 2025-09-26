"use client";

import { motion } from "framer-motion";
import { 
  Shield, 
  Lock, 
  FileCheck, 
  Globe,
  CheckCircle,
  AlertTriangle,
  Download,
  ExternalLink,
  Building2,
  Server,
  Database,
  Eye,
  Key,
  Users,
  Clock
} from "lucide-react";
import { TiltCard } from "@/components/tilt-card";
import { TextGlow } from "@/components/text-glow";

interface SecurityFeature {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  details: string[];
  status: "compliant" | "certified" | "monitored";
}

interface ComplianceCert {
  name: string;
  icon: React.ComponentType<any>;
  description: string;
  status: string;
  validity: string;
}

interface DataRegion {
  region: string;
  icon: React.ComponentType<any>;
  description: string;
  features: string[];
  compliance: string[];
}

const securityFeatures: SecurityFeature[] = [
  {
    icon: Shield,
    title: "Multi-Layer Security Architecture",
    description: "Comprehensive security framework protecting your data at every level",
    details: [
      "End-to-end encryption for data in transit and at rest",
      "Zero-trust network architecture with micro-segmentation",
      "Advanced threat detection and response systems",
      "Regular security audits and vulnerability assessments",
      "Automated security monitoring and alerting"
    ],
    status: "compliant"
  },
  {
    icon: Lock,
    title: "Identity & Access Management",
    description: "Robust authentication and authorization controls",
    details: [
      "Multi-factor authentication (MFA) enforcement",
      "Role-based access control (RBAC) with least privilege",
      "Single Sign-On (SSO) integration support",
      "Session management and timeout controls",
      "Audit logging for all access attempts"
    ],
    status: "compliant"
  },
  {
    icon: Database,
    title: "Data Protection & Privacy",
    description: "Advanced data protection measures and privacy controls",
    details: [
      "AES-256 encryption for data at rest",
      "TLS 1.3 encryption for data in transit",
      "Data anonymization and pseudonymization",
      "Right to be forgotten (GDPR Article 17)",
      "Data minimization and purpose limitation"
    ],
    status: "compliant"
  },
  {
    icon: Server,
    title: "Infrastructure Security",
    description: "Secure cloud infrastructure with enterprise-grade controls",
    details: [
      "SOC 2 Type II compliant data centers",
      "ISO 27001 certified infrastructure",
      "Regular penetration testing and vulnerability scans",
      "Disaster recovery and business continuity planning",
      "24/7 security operations center (SOC) monitoring"
    ],
    status: "certified"
  }
];

const complianceCerts: ComplianceCert[] = [
  {
    name: "SOC 2 Type II",
    icon: FileCheck,
    description: "Security, Availability, Processing Integrity, Confidentiality, and Privacy",
    status: "Certified",
    validity: "Valid until Dec 2024"
  },
  {
    name: "ISO 27001",
    icon: Shield,
    description: "Information Security Management System",
    status: "Certified",
    validity: "Valid until Mar 2025"
  },
  {
    name: "GDPR Compliance",
    icon: Globe,
    description: "General Data Protection Regulation",
    status: "Compliant",
    validity: "Ongoing"
  },
  {
    name: "CCPA Compliance",
    icon: Users,
    description: "California Consumer Privacy Act",
    status: "Compliant",
    validity: "Ongoing"
  },
  {
    name: "HIPAA Ready",
    icon: Lock,
    description: "Health Insurance Portability and Accountability Act",
    status: "Ready",
    validity: "On-demand"
  }
];

const dataRegions: DataRegion[] = [
  {
    region: "North America (US East)",
    icon: Building2,
    description: "Primary data center serving North American customers",
    features: [
      "AWS US East (N. Virginia) region",
      "99.99% uptime SLA",
      "Multi-AZ deployment",
      "Automated backups"
    ],
    compliance: ["SOC 2", "ISO 27001", "CCPA"]
  },
  {
    region: "Europe (EU West)",
    icon: Globe,
    description: "GDPR-compliant data center for European operations",
    features: [
      "AWS EU West (Ireland) region",
      "GDPR Article 45 adequacy decision",
      "Data sovereignty compliance",
      "Local support team"
    ],
    compliance: ["GDPR", "ISO 27001", "SOC 2"]
  },
  {
    region: "Asia Pacific (AP Southeast)",
    icon: Server,
    description: "Regional data center for Asia Pacific customers",
    features: [
      "AWS AP Southeast (Singapore) region",
      "Local data residency requirements",
      "Regional compliance standards",
      "24/7 local support"
    ],
    compliance: ["ISO 27001", "Local regulations"]
  }
];

const penetrationTestResults = [
  {
    test: "Web Application Security",
    date: "Nov 2024",
    status: "Passed",
    findings: "No critical vulnerabilities found",
    score: "A+"
  },
  {
    test: "Infrastructure Security",
    date: "Oct 2024", 
    status: "Passed",
    findings: "Minor recommendations implemented",
    score: "A"
  },
  {
    test: "API Security Assessment",
    date: "Sep 2024",
    status: "Passed", 
    findings: "All security controls validated",
    score: "A+"
  },
  {
    test: "Mobile Application Security",
    date: "Aug 2024",
    status: "Passed",
    findings: "Security best practices confirmed",
    score: "A"
  }
];

export default function SecurityCompliancePage() {
  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Hero Section */}
      <section className="container-lux py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, amount: 0.3 }} 
          transition={{ duration: 0.6 }} 
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-gradient-strong/20 border border-brand-gradient-strong/30 mb-6">
            <Shield className="h-4 w-4 text-brand.violet" />
            <span className="text-sm font-medium text-white">Security & Compliance</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            <TextGlow glowColor="rgba(255, 255, 255, 0.9)" glowIntensity={1.2}>
              Security & Compliance Deep Dive
            </TextGlow>
          </h1>
          
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto mb-8">
            Comprehensive security architecture, compliance certifications, and data protection measures that keep your data safe and your business compliant.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a 
                href="#architecture"
                className="cta-glow button-hover inline-flex items-center gap-2 rounded-lg bg-brand-gradient-strong text-white px-6 py-3 text-sm font-medium transition-all duration-300"
              >
                <Server className="h-4 w-4" />
                <span>View Architecture</span>
              </a>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a 
                href="#certifications"
                className="cta-glow button-hover inline-flex items-center gap-2 rounded-lg bg-neutral-800/60 text-white border border-white/20 px-6 py-3 text-sm font-medium hover:bg-neutral-700/60 transition-all duration-300"
              >
                <Download className="h-4 w-4" />
                <span>Download Certificates</span>
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* Security Architecture */}
        <section id="architecture" className="mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Security Architecture</h2>
            <p className="text-neutral-300 text-lg">Multi-layered security framework designed to protect your data and systems</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {securityFeatures.map((feature, i) => (
              <motion.div
                key={feature.title}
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
                      <div className="p-3 bg-brand-gradient-strong rounded-lg">
                        <feature.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                            feature.status === 'compliant' ? 'bg-green-500/20 text-green-400' :
                            feature.status === 'certified' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {feature.status === 'compliant' ? <CheckCircle className="h-3 w-3 inline mr-1" /> :
                             feature.status === 'certified' ? <FileCheck className="h-3 w-3 inline mr-1" /> :
                             <AlertTriangle className="h-3 w-3 inline mr-1" />}
                            {feature.status.charAt(0).toUpperCase() + feature.status.slice(1)}
                          </div>
                        </div>
                        <p className="text-neutral-300 text-sm mb-4">{feature.description}</p>
                      </div>
                    </div>
                    
                    <ul className="space-y-2">
                      {feature.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-neutral-400">
                          <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Compliance Certifications */}
        <section id="certifications" className="mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Compliance Certifications</h2>
            <p className="text-neutral-300 text-lg">Industry-recognized certifications demonstrating our commitment to security and compliance</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {complianceCerts.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
              >
                <TiltCard 
                  className="grad-border rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur p-6 h-full relative overflow-hidden shadow-2xl" 
                  intensity={5}
                >
                  <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(217,70,239,0.12), transparent 40%)" }} />
                  
                  <div className="relative z-10 text-center">
                    <div className="p-4 bg-brand-gradient-strong rounded-lg w-fit mx-auto mb-4">
                      <cert.icon className="h-8 w-8 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-semibold text-white mb-2">{cert.name}</h3>
                    <p className="text-neutral-300 text-sm mb-4">{cert.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-400">Status:</span>
                        <span className="text-green-400 font-medium">{cert.status}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-400">Valid:</span>
                        <span className="text-neutral-300">{cert.validity}</span>
                      </div>
                    </div>
                    
                    <button className="w-full cta-glow button-hover inline-flex items-center justify-center gap-2 rounded-lg bg-neutral-800/60 text-white border border-white/20 px-4 py-2 text-sm font-medium hover:bg-neutral-700/60 transition-all duration-300">
                      <Download className="h-4 w-4" />
                      <span>View Certificate</span>
                    </button>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Data Residency Options */}
        <section className="mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Data Residency Options</h2>
            <p className="text-neutral-300 text-lg">Choose the data center region that best meets your compliance and performance requirements</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {dataRegions.map((region, i) => (
              <motion.div
                key={region.region}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
              >
                <TiltCard 
                  className="grad-border rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur p-6 h-full relative overflow-hidden shadow-2xl" 
                  intensity={5}
                >
                  <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(217,70,239,0.12), transparent 40%)" }} />
                  
                  <div className="relative z-10">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 bg-brand-gradient-strong rounded-lg">
                        <region.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-white mb-2">{region.region}</h3>
                        <p className="text-neutral-300 text-sm mb-4">{region.description}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium text-white mb-2">Key Features:</h4>
                        <ul className="space-y-1">
                          {region.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-neutral-400">
                              <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-medium text-white mb-2">Compliance:</h4>
                        <div className="flex flex-wrap gap-1">
                          {region.compliance.map((comp, idx) => (
                            <span key={idx} className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                              {comp}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Penetration Testing Results */}
        <section className="mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Penetration Testing Results</h2>
            <p className="text-neutral-300 text-lg">Regular security assessments ensure our systems remain secure against evolving threats</p>
          </motion.div>

          <TiltCard 
            className="grad-border rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur p-8 relative overflow-hidden shadow-2xl" 
            intensity={5}
          >
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(217,70,239,0.12), transparent 40%)" }} />
            
            <div className="relative z-10">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {penetrationTestResults.map((test, i) => (
                  <motion.div
                    key={test.test}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.1 * i }}
                    className="text-center"
                  >
                    <div className="p-4 bg-brand-gradient-strong rounded-lg w-fit mx-auto mb-4">
                      <Eye className="h-6 w-6 text-white" />
                    </div>
                    
                    <h3 className="text-lg font-semibold text-white mb-2">{test.test}</h3>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-400">Date:</span>
                        <span className="text-neutral-300">{test.date}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-400">Status:</span>
                        <span className="text-green-400 font-medium">{test.status}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-400">Score:</span>
                        <span className="text-green-400 font-bold text-lg">{test.score}</span>
                      </div>
                    </div>
                    
                    <p className="text-xs text-neutral-400">{test.findings}</p>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8 text-center">
                <p className="text-neutral-300 mb-4">
                  All penetration tests are conducted by certified third-party security firms
                </p>
                <button className="cta-glow button-hover inline-flex items-center gap-2 rounded-lg bg-neutral-800/60 text-white border border-white/20 px-6 py-3 text-sm font-medium hover:bg-neutral-700/60 transition-all duration-300">
                  <Download className="h-4 w-4" />
                  <span>Download Full Report</span>
                </button>
              </div>
            </div>
          </TiltCard>
        </section>

        {/* Security Contact */}
        <section className="mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <TiltCard 
              className="grad-border rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur p-8 text-center relative overflow-hidden shadow-2xl" 
              intensity={5}
            >
              <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(217,70,239,0.12), transparent 40%)" }} />
              
              <div className="relative z-10">
                <div className="p-4 bg-brand-gradient-strong rounded-lg w-fit mx-auto mb-6">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-semibold text-white mb-4">Security Questions or Concerns?</h3>
                <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
                  Our security team is available to address any questions about our security measures, compliance certifications, or data protection practices.
                </p>
                
                <div className="flex flex-wrap justify-center gap-4">
                  <button className="cta-glow button-hover inline-flex items-center gap-2 rounded-lg bg-brand-gradient-strong text-white px-6 py-3 text-sm font-medium transition-all duration-300">
                    <Key className="h-4 w-4" />
                    <span>Contact Security Team</span>
                  </button>
                  
                  <button className="cta-glow button-hover inline-flex items-center gap-2 rounded-lg bg-neutral-800/60 text-white border border-white/20 px-6 py-3 text-sm font-medium hover:bg-neutral-700/60 transition-all duration-300">
                    <ExternalLink className="h-4 w-4" />
                    <span>Security Documentation</span>
                  </button>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </section>
      </section>
    </div>
  );
}
