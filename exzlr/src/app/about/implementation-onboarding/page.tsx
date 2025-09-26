"use client";

import { motion } from "framer-motion";
import { 
  Calendar, 
  CheckCircle, 
  Clock, 
  ArrowRight, 
  Users, 
  Settings, 
  BookOpen, 
  Award,
  Download,
  Upload,
  Zap,
  Target,
  BarChart3,
  Headphones,
  FileText,
  GraduationCap,
  Shield,
  PlayCircle,
  CheckSquare,
  Progress,
  CalendarDays
} from "lucide-react";
import { TiltCard } from "@/components/tilt-card";
import { TextGlow } from "@/components/text-glow";
import { useState } from "react";

const timelineData = [
  {
    phase: "Day 1",
    title: "Platform Setup & Initial Configuration",
    description: "Automated provisioning, security configuration, and initial user setup",
    tasks: [
      "Automated platform provisioning",
      "Security configuration setup",
      "Initial admin user creation",
      "Basic system configuration",
      "Domain and SSL setup"
    ],
    icon: Settings,
    color: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/30"
  },
  {
    phase: "Week 1",
    title: "Data Migration & Integration",
    description: "Seamless migration from existing tools with zero data loss",
    tasks: [
      "Data extraction from current tools",
      "Data mapping and transformation",
      "Automated data import",
      "Data validation and verification",
      "Integration testing"
    ],
    icon: Upload,
    color: "from-green-500/20 to-emerald-500/20",
    borderColor: "border-green-500/30"
  },
  {
    phase: "Month 1",
    title: "Training & Full Deployment",
    description: "Comprehensive training program and full production deployment",
    tasks: [
      "Team training sessions",
      "Workflow optimization",
      "Advanced feature training",
      "Go-live preparation",
      "Performance monitoring setup"
    ],
    icon: GraduationCap,
    color: "from-purple-500/20 to-violet-500/20",
    borderColor: "border-purple-500/30"
  }
];

const onboardingChecklist = [
  {
    category: "Initial Setup",
    items: [
      { task: "Account creation and admin setup", completed: false },
      { task: "Security configuration and permissions", completed: false },
      { task: "Domain configuration and SSL setup", completed: false },
      { task: "Initial user invitations", completed: false }
    ],
    icon: Settings
  },
  {
    category: "Data Migration",
    items: [
      { task: "Export data from existing tools", completed: false },
      { task: "Data mapping and transformation", completed: false },
      { task: "Import data into EXZLR platform", completed: false },
      { task: "Data validation and verification", completed: false }
    ],
    icon: Upload
  },
  {
    category: "Team Training",
    items: [
      { task: "Platform overview and navigation", completed: false },
      { task: "Core feature training sessions", completed: false },
      { task: "Workflow automation setup", completed: false },
      { task: "Advanced features training", completed: false }
    ],
    icon: BookOpen
  },
  {
    category: "Go Live",
    items: [
      { task: "Final system testing", completed: false },
      { task: "Performance monitoring setup", completed: false },
      { task: "Support team handover", completed: false },
      { task: "Production deployment", completed: false }
    ],
    icon: Zap
  }
];

const migrationServices = [
  {
    service: "Data Extraction",
    description: "Automated extraction from 50+ popular business tools",
    features: [
      "Support for CRM systems (Salesforce, HubSpot, Pipedrive)",
      "Project management tools (Asana, Trello, Monday.com)",
      "Communication platforms (Slack, Microsoft Teams)",
      "Document management systems",
      "Custom API integrations"
    ],
    icon: Download,
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    service: "Data Transformation",
    description: "Intelligent data mapping and format conversion",
    features: [
      "Automatic field mapping",
      "Data format standardization",
      "Duplicate detection and merging",
      "Data quality validation",
      "Custom transformation rules"
    ],
    icon: Settings,
    color: "from-green-500/20 to-emerald-500/20"
  },
  {
    service: "Data Import",
    description: "Seamless import with zero downtime",
    features: [
      "Batch processing for large datasets",
      "Real-time import monitoring",
      "Rollback capabilities",
      "Import validation and reporting",
      "Incremental data updates"
    ],
    icon: Upload,
    color: "from-purple-500/20 to-violet-500/20"
  },
  {
    service: "Integration Testing",
    description: "Comprehensive testing and validation",
    features: [
      "End-to-end workflow testing",
      "Data integrity verification",
      "Performance testing",
      "Security validation",
      "User acceptance testing"
    ],
    icon: CheckCircle,
    color: "from-orange-500/20 to-amber-500/20"
  }
];

const trainingPrograms = [
  {
    program: "Basic User Training",
    duration: "2 hours",
    format: "Live Session",
    description: "Essential platform navigation and core features",
    topics: [
      "Platform overview and navigation",
      "User interface and basic operations",
      "Creating and managing records",
      "Search and filtering",
      "Basic reporting and analytics"
    ],
    icon: Users,
    level: "Beginner"
  },
  {
    program: "Advanced Features Training",
    duration: "4 hours",
    format: "Workshop",
    description: "Advanced features and automation capabilities",
    topics: [
      "Workflow automation setup",
      "Advanced reporting and dashboards",
      "Integration management",
      "Custom field configuration",
      "API usage and development"
    ],
    icon: Zap,
    level: "Intermediate"
  },
  {
    program: "Administrator Certification",
    duration: "8 hours",
    format: "Intensive Course",
    description: "Complete administrator training with certification",
    topics: [
      "System administration",
      "Security and compliance management",
      "User management and permissions",
      "System configuration",
      "Troubleshooting and support"
    ],
    icon: Award,
    level: "Advanced"
  },
  {
    program: "Custom Training",
    duration: "Flexible",
    format: "Tailored",
    description: "Customized training for specific business needs",
    topics: [
      "Industry-specific workflows",
      "Custom integrations",
      "Advanced automation",
      "Performance optimization",
      "Best practices and optimization"
    ],
    icon: Target,
    level: "Custom"
  }
];

export default function ImplementationOnboardingPage() {
  const [selectedChecklist, setSelectedChecklist] = useState(0);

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
            Implementation & Onboarding
          </motion.span>
        </TextGlow>
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 8 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.45, delay: 0.05 }} 
        className="mt-4 text-neutral-300 max-w-4xl text-lg"
      >
        Get up and running quickly with our comprehensive implementation and onboarding program. 
        From initial setup to full deployment, we ensure a smooth transition with zero downtime and maximum efficiency.
      </motion.p>

      {/* Implementation Timeline */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.2 }} 
        transition={{ duration: 0.6 }} 
        className="mt-16"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-white mb-4 flex items-center justify-center gap-3">
            <CalendarDays className="h-8 w-8 text-brand.violet" />
            Implementation Timeline
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Our structured approach ensures rapid deployment with comprehensive support at every stage
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {timelineData.map((phase, index) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <TiltCard 
                className={`grad-border p-8 rounded-2xl border ${phase.borderColor} bg-neutral-900/50 backdrop-blur relative overflow-hidden h-full`}
                intensity={15}
              >
                <div className={`absolute inset-0 pointer-events-none bg-gradient-to-br ${phase.color} opacity-30`} />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${phase.color} border ${phase.borderColor}`}>
                      <phase.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-brand.violet">{phase.phase}</div>
                      <h3 className="text-xl font-semibold text-white">{phase.title}</h3>
                    </div>
                  </div>
                  
                  <p className="text-neutral-300 mb-6 leading-relaxed">
                    {phase.description}
                  </p>

                  <div className="space-y-3">
                    {phase.tasks.map((task, taskIndex) => (
                      <div key={taskIndex} className="flex items-center gap-3">
                        <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                        <span className="text-sm text-neutral-300">{task}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Onboarding Checklist */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.2 }} 
        transition={{ duration: 0.6 }} 
        className="mt-20"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-white mb-4 flex items-center justify-center gap-3">
            <CheckSquare className="h-8 w-8 text-brand.violet" />
            Onboarding Checklist with Progress Tracking
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Track your implementation progress with our comprehensive checklist and real-time progress monitoring
          </p>
        </div>

        <TiltCard className="grad-border rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur p-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Checklist Categories */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white mb-6">Implementation Phases</h3>
              {onboardingChecklist.map((category, index) => (
                <motion.button
                  key={category.category}
                  onClick={() => setSelectedChecklist(index)}
                  className={`w-full p-4 rounded-lg border transition-all duration-300 text-left ${
                    selectedChecklist === index
                      ? 'border-brand.violet bg-brand.violet/10 text-white'
                      : 'border-neutral-700 bg-neutral-800/50 text-neutral-300 hover:border-neutral-600'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-3">
                    <category.icon className="h-5 w-5 text-brand.violet" />
                    <span className="font-medium">{category.category}</span>
                    <div className="ml-auto">
                      <div className="text-sm text-neutral-400">
                        {category.items.filter(item => item.completed).length} / {category.items.length}
                      </div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Checklist Items */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white mb-6">
                {onboardingChecklist[selectedChecklist].category} Tasks
              </h3>
              <div className="space-y-3">
                {onboardingChecklist[selectedChecklist].items.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-neutral-800/30 border border-neutral-700/50"
                  >
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                      item.completed 
                        ? 'border-green-400 bg-green-400' 
                        : 'border-neutral-500'
                    }`}>
                      {item.completed && <CheckCircle className="h-3 w-3 text-white" />}
                    </div>
                    <span className={`text-sm ${
                      item.completed ? 'text-neutral-300 line-through' : 'text-white'
                    }`}>
                      {item.task}
                    </span>
                  </motion.div>
                ))}
              </div>
              
              {/* Progress Bar */}
              <div className="mt-6 p-4 bg-neutral-800/50 rounded-lg border border-neutral-700/50">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-white">Overall Progress</span>
                  <span className="text-sm text-neutral-400">
                    {Math.round(
                      onboardingChecklist.reduce((total, category) => 
                        total + category.items.filter(item => item.completed).length, 0
                      ) / onboardingChecklist.reduce((total, category) => 
                        total + category.items.length, 0
                      ) * 100
                    )}%
                  </span>
                </div>
                <div className="w-full bg-neutral-700 rounded-full h-2">
                  <motion.div 
                    className="bg-gradient-to-r from-brand.violet to-brand.pink h-2 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ 
                      width: `${Math.round(
                        onboardingChecklist.reduce((total, category) => 
                          total + category.items.filter(item => item.completed).length, 0
                        ) / onboardingChecklist.reduce((total, category) => 
                          total + category.items.length, 0
                        ) * 100
                      )}%` 
                    }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </TiltCard>
      </motion.div>

      {/* Migration Services */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.2 }} 
        transition={{ duration: 0.6 }} 
        className="mt-20"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-white mb-4 flex items-center justify-center gap-3">
            <Upload className="h-8 w-8 text-brand.violet" />
            Migration Services for Existing Tools
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Seamlessly migrate from your current tools with our comprehensive migration services
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {migrationServices.map((service, index) => (
            <motion.div
              key={service.service}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <TiltCard 
                className={`grad-border p-6 rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur relative overflow-hidden h-full`}
                intensity={15}
              >
                <div className={`absolute inset-0 pointer-events-none bg-gradient-to-br ${service.color} opacity-20`} />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${service.color} border border-white/20`}>
                      <service.icon className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="font-semibold text-white">{service.service}</h3>
                  </div>
                  
                  <p className="text-neutral-300 text-sm mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-xs text-neutral-400">
                        <CheckCircle className="h-3 w-3 text-green-400 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Training and Certification Programs */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.2 }} 
        transition={{ duration: 0.6 }} 
        className="mt-20"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-white mb-4 flex items-center justify-center gap-3">
            <GraduationCap className="h-8 w-8 text-brand.violet" />
            Training and Certification Programs
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Comprehensive training programs designed to maximize your team's productivity and platform adoption
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {trainingPrograms.map((program, index) => (
            <motion.div
              key={program.program}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <TiltCard 
                className="grad-border p-6 rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur relative overflow-hidden h-full"
                intensity={15}
              >
                <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(500px circle at var(--mx,50%) var(--my,50%), rgba(99,102,241,0.12), transparent 40%)" }} />
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <program.icon className="h-6 w-6 text-brand.violet" />
                      <div>
                        <h3 className="font-semibold text-white">{program.program}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs px-2 py-1 bg-brand.violet/20 text-brand.violet rounded-full">
                            {program.level}
                          </span>
                          <span className="text-xs text-neutral-400">{program.duration}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-neutral-400">{program.format}</div>
                    </div>
                  </div>
                  
                  <p className="text-neutral-300 text-sm mb-4 leading-relaxed">
                    {program.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-neutral-200">Topics Covered:</h4>
                    <ul className="space-y-1">
                      {program.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="flex items-center gap-2 text-xs text-neutral-400">
                          <PlayCircle className="h-3 w-3 text-brand.violet flex-shrink-0" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {program.level === "Advanced" && (
                    <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-green-400" />
                        <span className="text-sm font-medium text-green-400">Includes Certification</span>
                      </div>
                    </div>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Support Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.2 }} 
        transition={{ duration: 0.6 }} 
        className="mt-20"
      >
        <TiltCard className="grad-border rounded-2xl border border-white/10 bg-gradient-to-r from-brand.violet/10 via-brand.pink/10 to-brand.violet/10 backdrop-blur p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-semibold text-white mb-4 flex items-center justify-center gap-3">
              <Headphones className="h-8 w-8 text-brand.violet" />
              Dedicated Implementation Support
            </h2>
            <p className="text-neutral-300 max-w-2xl mx-auto">
              Our expert implementation team provides dedicated support throughout your entire onboarding journey
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 mb-4 inline-block">
                <Users className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">Dedicated Success Manager</h3>
              <p className="text-sm text-neutral-400">
                Personal success manager assigned to your account for the entire implementation process
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div className="p-4 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 mb-4 inline-block">
                <Clock className="h-8 w-8 text-green-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">24/7 Implementation Support</h3>
              <p className="text-sm text-neutral-400">
                Round-the-clock support during implementation with guaranteed response times
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500/20 to-violet-500/20 border border-purple-500/30 mb-4 inline-block">
                <BarChart3 className="h-8 w-8 text-purple-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">Progress Monitoring</h3>
              <p className="text-sm text-neutral-400">
                Real-time progress tracking and regular check-ins to ensure successful implementation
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
          className="grad-border p-8 rounded-2xl border border-white/10 bg-gradient-to-r from-brand.violet/10 via-brand.pink/10 to-brand.violet/10 backdrop-blur"
          intensity={10}
        >
          <h3 className="text-2xl font-semibold text-white mb-4">Ready to Get Started?</h3>
          <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
            Let's discuss your implementation needs and create a customized onboarding plan that fits your timeline and requirements.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-white bg-gradient-to-r from-brand.violet to-brand.pink rounded-lg hover:shadow-lg hover:shadow-brand.violet/25 transition-all duration-300 border border-white/10"
            >
              Schedule Implementation Call
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </TiltCard>
      </motion.div>
    </section>
  );
}
