"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Settings, 
  Zap, 
  Shield, 
  Users, 
  Leaf, 
  UserCheck, 
  Brain, 
  TrendingUp, 
  Code, 
  Database,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  XCircle,
  Star,
  ArrowRight,
  Monitor,
  Smartphone,
  Globe,
  BarChart3,
  Target,
  Clock,
  DollarSign
} from "lucide-react";
import { TiltCard } from "@/components/tilt-card";
import { TextGlow } from "@/components/text-glow";

// Mock data for products
const products = [
  {
    id: "complianceflow",
    name: "ComplianceFlow",
    icon: Shield,
    description: "Automated compliance management with real-time monitoring",
    features: ["Automated Audits", "Risk Assessment", "Policy Management", "Reporting Dashboard"],
    pricing: "$99/month",
    rating: 4.9,
    users: "10K+"
  },
  {
    id: "clientshelf",
    name: "ClientShelf",
    icon: Users,
    description: "Client relationship management with AI-powered insights",
    features: ["CRM Integration", "AI Analytics", "Communication Hub", "Task Automation"],
    pricing: "$149/month",
    rating: 4.8,
    users: "25K+"
  },
  {
    id: "carbongreen",
    name: "CarbonGreen",
    icon: Leaf,
    description: "Carbon footprint tracking and sustainability reporting",
    features: ["Carbon Tracking", "Sustainability Reports", "Goal Setting", "Team Collaboration"],
    pricing: "$79/month",
    rating: 4.7,
    users: "5K+"
  },
  {
    id: "onboardly",
    name: "Onboardly",
    icon: UserCheck,
    description: "Streamlined employee onboarding and training platform",
    features: ["Digital Onboarding", "Training Modules", "Progress Tracking", "Compliance Checks"],
    pricing: "$199/month",
    rating: 4.9,
    users: "15K+"
  },
  {
    id: "streamline",
    name: "Streamline",
    icon: Zap,
    description: "Workflow automation and process optimization",
    features: ["Process Automation", "Workflow Builder", "Integration Hub", "Analytics"],
    pricing: "$129/month",
    rating: 4.8,
    users: "20K+"
  },
  {
    id: "mindgarden",
    name: "MindGarden",
    icon: Brain,
    description: "AI-powered knowledge management and collaboration",
    features: ["Knowledge Base", "AI Search", "Team Collaboration", "Content Management"],
    pricing: "$179/month",
    rating: 4.6,
    users: "8K+"
  }
];

// Competitor data
const competitors = [
  {
    name: "Competitor A",
    features: {
      "Automated Audits": false,
      "Risk Assessment": true,
      "Policy Management": true,
      "Reporting Dashboard": false,
      "AI Analytics": false,
      "CRM Integration": true,
      "Carbon Tracking": false,
      "Sustainability Reports": true
    },
    pricing: "$199/month",
    rating: 4.2
  },
  {
    name: "Competitor B", 
    features: {
      "Automated Audits": true,
      "Risk Assessment": false,
      "Policy Management": true,
      "Reporting Dashboard": true,
      "AI Analytics": true,
      "CRM Integration": false,
      "Carbon Tracking": true,
      "Sustainability Reports": false
    },
    pricing: "$249/month",
    rating: 4.4
  }
];

export default function DemoPage() {
  const [activeProduct, setActiveProduct] = useState(products[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [showComparison, setShowComparison] = useState(false);
  const [selectedCompetitor, setSelectedCompetitor] = useState(competitors[0]);
  const [sandboxMode, setSandboxMode] = useState(false);
  const [sandboxData, setSandboxData] = useState({
    users: 150,
    revenue: 45000,
    efficiency: 87
  });

  const demoSteps = [
    { title: "Dashboard Overview", description: "Real-time analytics and key metrics" },
    { title: "Feature Exploration", description: "Interactive feature demonstration" },
    { title: "Data Visualization", description: "Charts and reports in action" },
    { title: "User Management", description: "Team collaboration features" },
    { title: "Settings & Configuration", description: "Customization options" }
  ];

  const handleProductChange = (product: typeof products[0]) => {
    setActiveProduct(product);
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const resetDemo = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const nextStep = () => {
    if (currentStep < demoSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Auto-advance demo when playing
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentStep((prev) => (prev + 1) % demoSteps.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  return (
    <section className="container-lux py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <motion.h1 
          className="font-['ABeeZee'] text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight mb-6"
          whileHover={{ scale: 1.02 }}
        >
          <TextGlow glowColor="rgba(99, 102, 241, 0.9)" glowIntensity={1.2}>
            Interactive Demo
          </TextGlow>
        </motion.h1>
        <p className="text-neutral-300 text-lg max-w-3xl mx-auto">
          Experience our products in action with live demos, interactive tours, and hands-on sandbox environments.
        </p>
      </motion.div>

      {/* Product Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mb-12"
      >
        <h2 className="text-2xl font-semibold mb-6 text-center">Choose a Product to Demo</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {products.map((product) => (
            <motion.button
              key={product.id}
              onClick={() => handleProductChange(product)}
              className={`p-4 rounded-xl border transition-all duration-300 ${
                activeProduct.id === product.id
                  ? "border-brand-violet bg-brand-violet/10 shadow-lg shadow-brand-violet/25"
                  : "border-white/10 bg-neutral-900/50 hover:border-white/20"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <product.icon className="h-8 w-8 mx-auto mb-2 text-brand-violet" />
              <p className="text-sm font-medium text-center">{product.name}</p>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Main Demo Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid lg:grid-cols-3 gap-8 mb-12"
      >
        {/* Demo Controls */}
        <div className="lg:col-span-1">
          <TiltCard className="grad-border p-6 rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Monitor className="h-5 w-5 text-brand-violet" />
              Live Demo
            </h3>
            
            {/* Demo Player */}
            <div className="mb-6">
              <div className="bg-neutral-800 rounded-lg p-4 mb-4 min-h-[200px] flex items-center justify-center">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center"
                >
                  <activeProduct.icon className="h-16 w-16 mx-auto mb-4 text-brand-violet" />
                  <h4 className="text-lg font-semibold mb-2">{demoSteps[currentStep].title}</h4>
                  <p className="text-neutral-400">{demoSteps[currentStep].description}</p>
                </motion.div>
              </div>
              
              {/* Controls */}
              <div className="flex items-center gap-2 mb-4">
                <motion.button
                  onClick={togglePlay}
                  className="flex items-center gap-2 px-4 py-2 bg-brand-violet text-white rounded-lg hover:bg-brand-violet/80 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  {isPlaying ? "Pause" : "Play"}
                </motion.button>
                <motion.button
                  onClick={resetDemo}
                  className="flex items-center gap-2 px-4 py-2 bg-neutral-700 text-white rounded-lg hover:bg-neutral-600 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </motion.button>
              </div>
              
              {/* Step Navigation */}
              <div className="flex items-center justify-between">
                <motion.button
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className="p-2 rounded-lg bg-neutral-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronLeft className="h-4 w-4" />
                </motion.button>
                
                <div className="flex gap-1">
                  {demoSteps.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentStep(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentStep ? "bg-brand-violet" : "bg-neutral-600"
                      }`}
                    />
                  ))}
                </div>
                
                <motion.button
                  onClick={nextStep}
                  disabled={currentStep === demoSteps.length - 1}
                  className="p-2 rounded-lg bg-neutral-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronRight className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            {/* Product Info */}
            <div className="border-t border-white/10 pt-4">
              <h4 className="font-semibold mb-2">{activeProduct.name}</h4>
              <p className="text-sm text-neutral-400 mb-3">{activeProduct.description}</p>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-400" />
                  <span>{activeProduct.rating}</span>
                </div>
                <span className="text-brand-violet font-semibold">{activeProduct.pricing}</span>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Interactive Tour */}
        <div className="lg:col-span-2">
          <TiltCard className="grad-border p-6 rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur h-full">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Target className="h-5 w-5 text-brand-violet" />
              Interactive Product Tour
            </h3>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              {activeProduct.features.map((feature, index) => (
                <motion.button
                  key={feature}
                  className="p-4 rounded-lg border border-white/10 bg-neutral-800/50 hover:border-brand-violet/50 transition-all duration-300 text-left"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="font-medium">{feature}</span>
                  </div>
                  <p className="text-sm text-neutral-400">
                    Click to explore this feature in detail
                  </p>
                </motion.button>
              ))}
            </div>

            {/* Feature Details */}
            <div className="bg-neutral-800/50 rounded-lg p-4">
              <h4 className="font-semibold mb-2">Feature Spotlight</h4>
              <p className="text-sm text-neutral-400">
                {activeProduct.features[currentStep % activeProduct.features.length]} - 
                Experience how this feature works in real-time with our interactive demo.
              </p>
            </div>
          </TiltCard>
        </div>
      </motion.div>

      {/* Sandbox Environment */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mb-12"
      >
        <TiltCard className="grad-border p-8 rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold flex items-center gap-2">
              <Globe className="h-6 w-6 text-brand-violet" />
              Try It Yourself - Sandbox Environment
            </h3>
            <motion.button
              onClick={() => setSandboxMode(!sandboxMode)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                sandboxMode
                  ? "bg-green-600 text-white"
                  : "bg-brand-violet text-white hover:bg-brand-violet/80"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {sandboxMode ? "Exit Sandbox" : "Enter Sandbox"}
            </motion.button>
          </div>

          <AnimatePresence>
            {sandboxMode && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-3 gap-6"
              >
                <div className="bg-neutral-800/50 rounded-lg p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="h-5 w-5 text-blue-400" />
                    <h4 className="font-semibold">Active Users</h4>
                  </div>
                  <div className="text-3xl font-bold text-blue-400 mb-2">{sandboxData.users}</div>
                  <motion.button
                    onClick={() => setSandboxData(prev => ({ ...prev, users: prev.users + Math.floor(Math.random() * 10) }))}
                    className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    Simulate User Activity
                  </motion.button>
                </div>

                <div className="bg-neutral-800/50 rounded-lg p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <DollarSign className="h-5 w-5 text-green-400" />
                    <h4 className="font-semibold">Monthly Revenue</h4>
                  </div>
                  <div className="text-3xl font-bold text-green-400 mb-2">${sandboxData.revenue.toLocaleString()}</div>
                  <motion.button
                    onClick={() => setSandboxData(prev => ({ ...prev, revenue: prev.revenue + Math.floor(Math.random() * 5000) }))}
                    className="text-sm text-green-400 hover:text-green-300 transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    Generate Revenue
                  </motion.button>
                </div>

                <div className="bg-neutral-800/50 rounded-lg p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <BarChart3 className="h-5 w-5 text-purple-400" />
                    <h4 className="font-semibold">Efficiency</h4>
                  </div>
                  <div className="text-3xl font-bold text-purple-400 mb-2">{sandboxData.efficiency}%</div>
                  <motion.button
                    onClick={() => setSandboxData(prev => ({ ...prev, efficiency: Math.min(100, prev.efficiency + Math.floor(Math.random() * 5)) }))}
                    className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    Optimize Process
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!sandboxMode && (
            <div className="text-center py-8">
              <p className="text-neutral-400 mb-4">
                Experience our products hands-on with our interactive sandbox environment
              </p>
              <div className="flex justify-center gap-4">
                <motion.button
                  className="flex items-center gap-2 px-6 py-3 bg-brand-violet text-white rounded-lg hover:bg-brand-violet/80 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Smartphone className="h-4 w-4" />
                  Mobile Demo
                </motion.button>
                <motion.button
                  className="flex items-center gap-2 px-6 py-3 bg-neutral-700 text-white rounded-lg hover:bg-neutral-600 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Settings className="h-4 w-4" />
                  Customize Demo
                </motion.button>
              </div>
            </div>
          )}
        </TiltCard>
      </motion.div>

      {/* Feature Comparison Tool */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <TiltCard className="grad-border p-8 rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold flex items-center gap-2">
              <BarChart3 className="h-6 w-6 text-brand-violet" />
              Feature Comparison Tool
            </h3>
            <motion.button
              onClick={() => setShowComparison(!showComparison)}
              className="px-6 py-3 bg-brand-violet text-white rounded-lg hover:bg-brand-violet/80 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {showComparison ? "Hide Comparison" : "Compare with Competitors"}
            </motion.button>
          </div>

          <AnimatePresence>
            {showComparison && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-3 px-4 font-semibold">Feature</th>
                        <th className="text-center py-3 px-4 font-semibold text-brand-violet">{activeProduct.name}</th>
                        {competitors.map((competitor) => (
                          <th key={competitor.name} className="text-center py-3 px-4 font-semibold">
                            {competitor.name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {Object.keys(competitors[0].features).map((feature) => (
                        <tr key={feature} className="border-b border-white/5">
                          <td className="py-3 px-4 font-medium">{feature}</td>
                          <td className="py-3 px-4 text-center">
                            <CheckCircle className="h-5 w-5 text-green-400 mx-auto" />
                          </td>
                          {competitors.map((competitor) => (
                            <td key={competitor.name} className="py-3 px-4 text-center">
                              {competitor.features[feature as keyof typeof competitor.features] ? (
                                <CheckCircle className="h-5 w-5 text-green-400 mx-auto" />
                              ) : (
                                <XCircle className="h-5 w-5 text-red-400 mx-auto" />
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 grid md:grid-cols-3 gap-6">
                  <div className="bg-neutral-800/50 rounded-lg p-4">
                    <h4 className="font-semibold mb-2 text-brand-violet">{activeProduct.name}</h4>
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="h-4 w-4 text-yellow-400" />
                      <span>{activeProduct.rating}</span>
                    </div>
                    <div className="text-lg font-semibold text-brand-violet">{activeProduct.pricing}</div>
                  </div>
                  {competitors.map((competitor) => (
                    <div key={competitor.name} className="bg-neutral-800/50 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">{competitor.name}</h4>
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="h-4 w-4 text-yellow-400" />
                        <span>{competitor.rating}</span>
                      </div>
                      <div className="text-lg font-semibold">{competitor.pricing}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!showComparison && (
            <div className="text-center py-8">
              <p className="text-neutral-400 mb-4">
                Compare our features with competitors to see why we're the best choice
              </p>
              <div className="flex justify-center gap-4">
                <motion.button
                  className="flex items-center gap-2 px-6 py-3 bg-brand-violet text-white rounded-lg hover:bg-brand-violet/80 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ArrowRight className="h-4 w-4" />
                  View Full Comparison
                </motion.button>
              </div>
            </div>
          )}
        </TiltCard>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="text-center mt-16"
      >
        <h3 className="text-2xl font-semibold mb-4">Ready to Get Started?</h3>
        <p className="text-neutral-400 mb-8 max-w-2xl mx-auto">
          Experience the power of our products with a free trial. No credit card required.
        </p>
        <div className="flex justify-center gap-4">
          <motion.button
            className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-violet to-brand-pink text-white rounded-lg hover:shadow-lg hover:shadow-brand-violet/25 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Free Trial
            <ArrowRight className="h-4 w-4" />
          </motion.button>
          <motion.button
            className="flex items-center gap-2 px-8 py-4 border border-white/20 text-white rounded-lg hover:bg-white/5 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Schedule Demo
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
