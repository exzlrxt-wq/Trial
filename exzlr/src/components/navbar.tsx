"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, ArrowRight, ChevronDown, Shield, Users, Leaf, UserCheck, Zap, Brain, TrendingUp, Code, Database, HelpCircle, Info, Mail, FileText, Settings, DollarSign, Lock, Headphones, Calculator, Monitor, Building2, Server, Layers, CheckSquare } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links: { href: Route; label: string; icon?: any }[] = [
  { href: "/", label: "Home" },
  { href: "/billing", label: "Pricing" },
];

const products = [
  { href: "/products", label: "All Products", icon: null },
  { href: "/products/complianceflow", label: "ComplianceFlow", icon: Shield },
  { href: "/products/clientshelf", label: "ClientShelf", icon: Users },
  { href: "/products/carbongreen", label: "CarbonGreen", icon: Leaf },
  { href: "/products/onboardly", label: "Onboardly", icon: UserCheck },
  { href: "/products/streamline", label: "Streamline", icon: Zap },
  { href: "/products/mindgarden", label: "MindGarden", icon: Brain },
  { href: "/products/leadflow", label: "LeadFlow", icon: TrendingUp },
  { href: "/products/codetowave", label: "CodeToWave", icon: Code },
  { href: "/products/cymatrix", label: "Cymatrix", icon: Database },
];

const aboutItems = [
  { href: "/about", label: "About Us", icon: Info },
  { href: "/about/showcase", label: "Enhanced Product Showcase", icon: Layers },
  { href: "/about/industry-landing-pages", label: "Industry Solutions", icon: Building2 },
  { href: "/demo", label: "Interactive Demo", icon: Monitor },
  { href: "/about/roi-calculator", label: "ROI Calculator", icon: Calculator },
  { href: "/about/competitive-advantage", label: "Competitive Advantage", icon: TrendingUp },
  { href: "/about/implementation-onboarding", label: "Implementation & Onboarding", icon: CheckSquare },
];

const contactItems = [
  { href: "/contact", label: "Contact Us", icon: Mail },
];

const resourcesItems = [
  { href: "/resources", label: "All Resources", icon: FileText },
  { href: "/resources/security-compliance", label: "Security & Compliance Deep Dive", icon: Server },
];

const faqItems = [
  { href: "/faq", label: "All FAQ", icon: HelpCircle },
  { href: "/faq#general", label: "General", icon: Info },
  { href: "/faq#products-features", label: "Products & Features", icon: Settings },
  { href: "/faq#pricing-billing", label: "Pricing & Billing", icon: DollarSign },
  { href: "/faq#technical-security", label: "Technical & Security", icon: Lock },
  { href: "/faq#support-training", label: "Support & Training", icon: Headphones },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "sticky top-0 z-40 w-full backdrop-blur supports-[backdrop-filter] transition-all duration-300",
        scrolled 
          ? "bg-neutral-950/80 shadow-lg shadow-black/20" 
          : "bg-neutral-950/60"
      )}
    >
      <div className="w-full grid grid-cols-3 h-16 items-center px-12">
        {/* Logo - Left */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="flex justify-start"
        >
          <Link href="/" className="flex items-center gap-2 group">
            <motion.span 
              className="font-semibold tracking-wide lowercase text-white group-hover:text-brand.violet transition-colors duration-300"
              whileHover={{ x: 2 }}
            >
              exzlr
            </motion.span>
          </Link>
        </motion.div>
        
        {/* Navigation - Center */}
        <nav className="hidden lg:flex items-center gap-1 justify-center">
          {links.map((l, index) => (
            <motion.div
              key={l.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={l.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium transition-all duration-300 group",
                  pathname === l.href 
                    ? "text-white" 
                    : "text-neutral-300 hover:text-white"
                )}
              >
                <span className="relative z-10">{l.label}</span>
                
                {/* Subtle pulsing glow for active item */}
                <motion.div
                  className="absolute inset-0 rounded-lg"
                  initial={false}
                  animate={{ 
                    opacity: pathname === l.href ? 1 : 0,
                    scale: pathname === l.href ? 1 : 0.8
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  style={{
                    background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                    filter: "blur(8px)",
                  }}
                />
                
                {/* Pulsing animation for active item */}
                <motion.div
                  className="absolute inset-0 rounded-lg"
                  initial={false}
                  animate={{ 
                    opacity: pathname === l.href ? [0.3, 0.6, 0.3] : 0,
                    scale: pathname === l.href ? [1, 1.1, 1] : 1
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: pathname === l.href ? Infinity : 0,
                    ease: "easeInOut"
                  }}
                  style={{
                    background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                    filter: "blur(12px)",
                  }}
                />
                
                {/* Hover glow effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)"
                  }}
                />
              </Link>
            </motion.div>
          ))}
          
          {/* Products Dropdown */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: links.length * 0.1 }}
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <Link
              href="/products"
              className={cn(
                "relative px-4 py-2 text-sm font-medium transition-all duration-300 group flex items-center gap-1",
                pathname.startsWith("/products") 
                  ? "text-white" 
                  : "text-neutral-300 hover:text-white"
              )}
            >
              <span className="relative z-10">Products</span>
              <motion.div
                animate={{ rotate: productsOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="h-3 w-3" />
              </motion.div>
              
              {/* Subtle pulsing glow for active item */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                initial={false}
                animate={{ 
                  opacity: pathname.startsWith("/products") ? 1 : 0,
                  scale: pathname.startsWith("/products") ? 1 : 0.8
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{
                  background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                  filter: "blur(8px)",
                }}
              />
              
              {/* Pulsing animation for active item */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                initial={false}
                animate={{ 
                  opacity: pathname.startsWith("/products") ? [0.3, 0.6, 0.3] : 0,
                  scale: pathname.startsWith("/products") ? [1, 1.1, 1] : 1
                }}
                transition={{ 
                  duration: 2,
                  repeat: pathname.startsWith("/products") ? Infinity : 0,
                  ease: "easeInOut"
                }}
                style={{
                  background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                  filter: "blur(12px)",
                }}
              />
              
              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)"
                }}
              />
            </Link>
            
            <AnimatePresence>
              {productsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-2 w-64 bg-neutral-900/70 backdrop-blur-sm border border-white/5 rounded-xl shadow-xl z-50 overflow-hidden"
                >
                  <div className="p-2">
                    {products.map((product, index) => (
                      <motion.div
                        key={product.href}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                      >
                        <Link
                          href={product.href}
                          className={cn(
                            "relative flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-all duration-200 group",
                            pathname === product.href 
                              ? "text-white" 
                              : "text-neutral-300 hover:text-white"
                          )}
                        >
                          {product.icon && <product.icon className="h-4 w-4 text-brand.violet" />}
                          <span className="relative z-10 font-medium">{product.label}</span>
                          
                          {/* Subtle pulsing glow for active item */}
                          <motion.div
                            className="absolute inset-0 rounded-lg"
                            initial={false}
                            animate={{ 
                              opacity: pathname === product.href ? 1 : 0,
                              scale: pathname === product.href ? 1 : 0.8
                            }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            style={{
                              background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                              filter: "blur(8px)",
                            }}
                          />
                          
                          {/* Pulsing animation for active item */}
                          <motion.div
                            className="absolute inset-0 rounded-lg"
                            initial={false}
                            animate={{ 
                              opacity: pathname === product.href ? [0.3, 0.6, 0.3] : 0,
                              scale: pathname === product.href ? [1, 1.1, 1] : 1
                            }}
                            transition={{ 
                              duration: 2,
                              repeat: pathname === product.href ? Infinity : 0,
                              ease: "easeInOut"
                            }}
                            style={{
                              background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                              filter: "blur(12px)",
                            }}
                          />
                          
                          {/* Hover glow effect */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          />
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
          
          {/* About Dropdown */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: (links.length + 1) * 0.1 }}
            className="relative"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button
              className={cn(
                "relative px-4 py-2 text-sm font-medium transition-all duration-300 group flex items-center gap-1",
                pathname.startsWith("/about") 
                  ? "text-white" 
                  : "text-neutral-300 hover:text-white"
              )}
            >
              <span className="relative z-10">About</span>
              <motion.div
                animate={{ rotate: aboutOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="h-3 w-3" />
              </motion.div>
              
              {/* Subtle pulsing glow for active item */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                initial={false}
                animate={{ 
                  opacity: pathname.startsWith("/about") ? 1 : 0,
                  scale: pathname.startsWith("/about") ? 1 : 0.8
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{
                  background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                  filter: "blur(8px)",
                }}
              />
              
              {/* Pulsing animation for active item */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                initial={false}
                animate={{ 
                  opacity: pathname.startsWith("/about") ? [0.3, 0.6, 0.3] : 0,
                  scale: pathname.startsWith("/about") ? [1, 1.1, 1] : 1
                }}
                transition={{ 
                  duration: 2,
                  repeat: pathname.startsWith("/about") ? Infinity : 0,
                  ease: "easeInOut"
                }}
                style={{
                  background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                  filter: "blur(12px)",
                }}
              />
              
              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)"
                }}
              />
            </button>
            
            <AnimatePresence>
              {aboutOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-2 w-48 bg-neutral-900/70 backdrop-blur-sm border border-white/5 rounded-xl shadow-xl z-50 overflow-hidden"
                >
                  <div className="p-2">
                    {aboutItems.map((item, index) => (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          className={cn(
                            "relative flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-all duration-200 group",
                            pathname === item.href 
                              ? "text-white" 
                              : "text-neutral-300 hover:text-white"
                          )}
                        >
                          {item.icon && <item.icon className="h-4 w-4 text-brand.violet" />}
                          <span className="relative z-10 font-medium">{item.label}</span>
                          
                          {/* Subtle pulsing glow for active item */}
                          <motion.div
                            className="absolute inset-0 rounded-lg"
                            initial={false}
                            animate={{ 
                              opacity: pathname === item.href ? 1 : 0,
                              scale: pathname === item.href ? 1 : 0.8
                            }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            style={{
                              background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                              filter: "blur(8px)",
                            }}
                          />
                          
                          {/* Pulsing animation for active item */}
                          <motion.div
                            className="absolute inset-0 rounded-lg"
                            initial={false}
                            animate={{ 
                              opacity: pathname === item.href ? [0.3, 0.6, 0.3] : 0,
                              scale: pathname === item.href ? [1, 1.1, 1] : 1
                            }}
                            transition={{ 
                              duration: 2,
                              repeat: pathname === item.href ? Infinity : 0,
                              ease: "easeInOut"
                            }}
                            style={{
                              background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                              filter: "blur(12px)",
                            }}
                          />
                          
                          {/* Hover glow effect */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          />
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
          
          {/* Resources Dropdown */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: (links.length + 2) * 0.1 }}
            className="relative"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <Link
              href="/resources"
              className={cn(
                "relative px-4 py-2 text-sm font-medium transition-all duration-300 group flex items-center gap-1",
                pathname.startsWith("/resources") 
                  ? "text-white" 
                  : "text-neutral-300 hover:text-white"
              )}
            >
              <span className="relative z-10">Resources</span>
              <motion.div
                animate={{ rotate: resourcesOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="h-3 w-3" />
              </motion.div>
              
              {/* Subtle pulsing glow for active item */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                initial={false}
                animate={{ 
                  opacity: pathname.startsWith("/resources") ? 1 : 0,
                  scale: pathname.startsWith("/resources") ? 1 : 0.8
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{
                  background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                  filter: "blur(8px)",
                }}
              />
              
              {/* Pulsing animation for active item */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                initial={false}
                animate={{ 
                  opacity: pathname.startsWith("/resources") ? [0.3, 0.6, 0.3] : 0,
                  scale: pathname.startsWith("/resources") ? [1, 1.1, 1] : 1
                }}
                transition={{ 
                  duration: 2,
                  repeat: pathname.startsWith("/resources") ? Infinity : 0,
                  ease: "easeInOut"
                }}
                style={{
                  background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                  filter: "blur(12px)",
                }}
              />
              
              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)"
                }}
              />
            </Link>
            
            <AnimatePresence>
              {resourcesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-2 w-64 bg-neutral-900/70 backdrop-blur-sm border border-white/5 rounded-xl shadow-xl z-50 overflow-hidden"
                >
                  <div className="p-2">
                    {resourcesItems.map((item, index) => (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          className={cn(
                            "relative flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-all duration-200 group",
                            pathname === item.href 
                              ? "text-white" 
                              : "text-neutral-300 hover:text-white"
                          )}
                        >
                          {item.icon && <item.icon className="h-4 w-4 text-brand.violet" />}
                          <span className="relative z-10 font-medium">{item.label}</span>
                          
                          {/* Subtle pulsing glow for active item */}
                          <motion.div
                            className="absolute inset-0 rounded-lg"
                            initial={false}
                            animate={{ 
                              opacity: pathname === item.href ? 1 : 0,
                              scale: pathname === item.href ? 1 : 0.8
                            }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            style={{
                              background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                              filter: "blur(8px)",
                            }}
                          />
                          
                          {/* Pulsing animation for active item */}
                          <motion.div
                            className="absolute inset-0 rounded-lg"
                            initial={false}
                            animate={{ 
                              opacity: pathname === item.href ? [0.3, 0.6, 0.3] : 0,
                              scale: pathname === item.href ? [1, 1.1, 1] : 1
                            }}
                            transition={{ 
                              duration: 2,
                              repeat: pathname === item.href ? Infinity : 0,
                              ease: "easeInOut"
                            }}
                            style={{
                              background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                              filter: "blur(12px)",
                            }}
                          />
                          
                          {/* Hover glow effect */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          />
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
          
          {/* Contact Dropdown */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: (links.length + 3) * 0.1 }}
            className="relative"
            onMouseEnter={() => setContactOpen(true)}
            onMouseLeave={() => setContactOpen(false)}
          >
            <button
              className={cn(
                "relative px-4 py-2 text-sm font-medium transition-all duration-300 group flex items-center gap-1",
                pathname.startsWith("/contact") 
                  ? "text-white" 
                  : "text-neutral-300 hover:text-white"
              )}
            >
              <span className="relative z-10">Contact</span>
              <motion.div
                animate={{ rotate: contactOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="h-3 w-3" />
              </motion.div>
              
              {/* Subtle pulsing glow for active item */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                initial={false}
                animate={{ 
                  opacity: pathname.startsWith("/contact") ? 1 : 0,
                  scale: pathname.startsWith("/contact") ? 1 : 0.8
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{
                  background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                  filter: "blur(8px)",
                }}
              />
              
              {/* Pulsing animation for active item */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                initial={false}
                animate={{ 
                  opacity: pathname.startsWith("/contact") ? [0.3, 0.6, 0.3] : 0,
                  scale: pathname.startsWith("/contact") ? [1, 1.1, 1] : 1
                }}
                transition={{ 
                  duration: 2,
                  repeat: pathname.startsWith("/contact") ? Infinity : 0,
                  ease: "easeInOut"
                }}
                style={{
                  background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                  filter: "blur(12px)",
                }}
              />
              
              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)"
                }}
              />
            </button>
            
            <AnimatePresence>
              {contactOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-2 w-48 bg-neutral-900/70 backdrop-blur-sm border border-white/5 rounded-xl shadow-xl z-50 overflow-hidden"
                >
                  <div className="p-2">
                    {contactItems.map((item, index) => (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          className={cn(
                            "relative flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-all duration-200 group",
                            pathname === item.href 
                              ? "text-white" 
                              : "text-neutral-300 hover:text-white"
                          )}
                        >
                          {item.icon && <item.icon className="h-4 w-4 text-brand.violet" />}
                          <span className="relative z-10 font-medium">{item.label}</span>
                          
                          {/* Subtle pulsing glow for active item */}
                          <motion.div
                            className="absolute inset-0 rounded-lg"
                            initial={false}
                            animate={{ 
                              opacity: pathname === item.href ? 1 : 0,
                              scale: pathname === item.href ? 1 : 0.8
                            }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            style={{
                              background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                              filter: "blur(8px)",
                            }}
                          />
                          
                          {/* Pulsing animation for active item */}
                          <motion.div
                            className="absolute inset-0 rounded-lg"
                            initial={false}
                            animate={{ 
                              opacity: pathname === item.href ? [0.3, 0.6, 0.3] : 0,
                              scale: pathname === item.href ? [1, 1.1, 1] : 1
                            }}
                            transition={{ 
                              duration: 2,
                              repeat: pathname === item.href ? Infinity : 0,
                              ease: "easeInOut"
                            }}
                            style={{
                              background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                              filter: "blur(12px)",
                            }}
                          />
                          
                          {/* Hover glow effect */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          />
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
          
          {/* FAQ Dropdown */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: (links.length + 4) * 0.1 }}
            className="relative"
            onMouseEnter={() => setFaqOpen(true)}
            onMouseLeave={() => setFaqOpen(false)}
          >
            <button
              className={cn(
                "relative px-4 py-2 text-sm font-medium transition-all duration-300 group flex items-center gap-1",
                pathname.startsWith("/faq") 
                  ? "text-white" 
                  : "text-neutral-300 hover:text-white"
              )}
            >
              <span className="relative z-10">FAQ</span>
              <motion.div
                animate={{ rotate: faqOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="h-3 w-3" />
              </motion.div>
              
              {/* Subtle pulsing glow for active item */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                initial={false}
                animate={{ 
                  opacity: pathname.startsWith("/faq") ? 1 : 0,
                  scale: pathname.startsWith("/faq") ? 1 : 0.8
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{
                  background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                  filter: "blur(8px)",
                }}
              />
              
              {/* Pulsing animation for active item */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                initial={false}
                animate={{ 
                  opacity: pathname.startsWith("/faq") ? [0.3, 0.6, 0.3] : 0,
                  scale: pathname.startsWith("/faq") ? [1, 1.1, 1] : 1
                }}
                transition={{ 
                  duration: 2,
                  repeat: pathname.startsWith("/faq") ? Infinity : 0,
                  ease: "easeInOut"
                }}
                style={{
                  background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                  filter: "blur(12px)",
                }}
              />
              
              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)"
                }}
              />
            </button>
            
            <AnimatePresence>
              {faqOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-2 w-48 bg-neutral-900/70 backdrop-blur-sm border border-white/5 rounded-xl shadow-xl z-50 overflow-hidden"
                >
                  <div className="p-2">
                    {faqItems.map((item, index) => (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          className={cn(
                            "relative flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-all duration-200 group",
                            pathname === item.href 
                              ? "text-white" 
                              : "text-neutral-300 hover:text-white"
                          )}
                        >
                          {item.icon && <item.icon className="h-4 w-4 text-brand.violet" />}
                          <span className="relative z-10 font-medium">{item.label}</span>
                          
                          {/* Subtle pulsing glow for active item */}
                          <motion.div
                            className="absolute inset-0 rounded-lg"
                            initial={false}
                            animate={{ 
                              opacity: pathname === item.href ? 1 : 0,
                              scale: pathname === item.href ? 1 : 0.8
                            }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            style={{
                              background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                              filter: "blur(8px)",
                            }}
                          />
                          
                          {/* Pulsing animation for active item */}
                          <motion.div
                            className="absolute inset-0 rounded-lg"
                            initial={false}
                            animate={{ 
                              opacity: pathname === item.href ? [0.3, 0.6, 0.3] : 0,
                              scale: pathname === item.href ? [1, 1.1, 1] : 1
                            }}
                            transition={{ 
                              duration: 2,
                              repeat: pathname === item.href ? Infinity : 0,
                              ease: "easeInOut"
                            }}
                            style={{
                              background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                              filter: "blur(12px)",
                            }}
                          />
                          
                          {/* Hover glow effect */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          />
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </nav>
        
        {/* Controls - Right */}
        <div className="flex items-center gap-2 justify-end">
          {/* Auth Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden sm:flex items-center gap-2"
          >
            <motion.div
              whileHover={{ 
                scale: 1.05,
                y: -2,
                boxShadow: "0 10px 20px rgba(139, 92, 246, 0.3), 0 0 15px rgba(139, 92, 246, 0.2)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-brand.violet/20 to-brand.pink/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Link
                href="/auth"
                className="relative cta-glow button-hover inline-flex items-center gap-2 rounded-xl border border-brand.violet/30 bg-gradient-to-r from-brand.violet/20 via-brand.pink/20 to-brand.violet/20 backdrop-blur-sm px-4 py-2 text-sm font-medium text-white hover:border-brand.violet/50 hover:from-brand.violet/30 hover:via-brand.pink/30 hover:to-brand.violet/30 transition-all duration-300 shadow-lg hover:shadow-2xl"
              >
                Sign In
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ 
                scale: 1.05,
                y: -2,
                boxShadow: "0 10px 20px rgba(236, 72, 153, 0.3), 0 0 15px rgba(236, 72, 153, 0.2)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-brand.pink/20 to-brand.violet/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Link
                href="/auth"
                className="relative cta-glow button-hover inline-flex items-center gap-2 rounded-xl border border-brand.pink/30 bg-gradient-to-r from-brand.pink/20 via-brand.violet/20 to-brand.pink/20 backdrop-blur-sm px-4 py-2 text-sm font-medium text-white hover:border-brand.pink/50 hover:from-brand.pink/30 hover:via-brand.violet/30 hover:to-brand.pink/30 transition-all duration-300 shadow-lg hover:shadow-2xl"
              >
                Sign Up
              </Link>
            </motion.div>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/billing"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-brand.violet to-brand.pink rounded-lg hover:shadow-lg hover:shadow-brand.violet/25 transition-all duration-300 border border-white/10"
            >
              Get Started
              <ArrowRight className="h-3 w-3" />
            </Link>
          </motion.div>


          {/* Mobile Menu */}
          <motion.button
            aria-label="Toggle Menu"
            className="md:hidden p-2 rounded-lg border border-white/10 hover:bg-white/5 transition-all duration-300"
            onClick={() => setOpen((v) => !v)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ rotate: open ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <Menu className="h-5 w-5" />
            </motion.div>
          </motion.button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden border-t border-white/10 overflow-hidden"
          >
            <div className="container-lux py-4 flex flex-col gap-2">
              {links.map((l, index) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "relative flex items-center gap-2 py-3 px-3 text-sm font-medium rounded-lg transition-all duration-300 group",
                      pathname === l.href 
                        ? "text-white" 
                        : "text-neutral-300 hover:text-white"
                    )}
                  >
                    {l.icon && <l.icon className="h-4 w-4" />}
                    <span className="relative z-10">{l.label}</span>
                    
                    {/* Subtle pulsing glow for active item */}
                    <motion.div
                      className="absolute inset-0 rounded-lg"
                      initial={false}
                      animate={{ 
                        opacity: pathname === l.href ? 1 : 0,
                        scale: pathname === l.href ? 1 : 0.8
                      }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      style={{
                        background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                        filter: "blur(8px)",
                      }}
                    />
                    
                    {/* Pulsing animation for active item */}
                    <motion.div
                      className="absolute inset-0 rounded-lg"
                      initial={false}
                      animate={{ 
                        opacity: pathname === l.href ? [0.3, 0.6, 0.3] : 0,
                        scale: pathname === l.href ? [1, 1.1, 1] : 1
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: pathname === l.href ? Infinity : 0,
                        ease: "easeInOut"
                      }}
                      style={{
                        background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                        filter: "blur(12px)",
                      }}
                    />
                    
                    {/* Hover glow effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </Link>
                </motion.div>
              ))}
              
              {/* Mobile Products Section */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: links.length * 0.1 }}
                className="pt-2 border-t border-white/10"
              >
                <div className="px-3 py-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  Products
                </div>
                {products.map((product, index) => (
                  <motion.div
                    key={product.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: (links.length + index + 1) * 0.1 }}
                  >
                    <Link
                      href={product.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "relative flex items-center gap-2 py-2 px-3 text-sm font-medium rounded-lg transition-all duration-300 group",
                        pathname === product.href 
                          ? "text-white" 
                          : "text-neutral-300 hover:text-white"
                      )}
                    >
                      {product.icon && <product.icon className="h-4 w-4 text-brand.violet" />}
                      <span className="relative z-10">{product.label}</span>
                      
                      {/* Subtle pulsing glow for active item */}
                      <motion.div
                        className="absolute inset-0 rounded-lg"
                        initial={false}
                        animate={{ 
                          opacity: pathname === product.href ? 1 : 0,
                          scale: pathname === product.href ? 1 : 0.8
                        }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        style={{
                          background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                          filter: "blur(8px)",
                        }}
                      />
                      
                      {/* Pulsing animation for active item */}
                      <motion.div
                        className="absolute inset-0 rounded-lg"
                        initial={false}
                        animate={{ 
                          opacity: pathname === product.href ? [0.3, 0.6, 0.3] : 0,
                          scale: pathname === product.href ? [1, 1.1, 1] : 1
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: pathname === product.href ? Infinity : 0,
                          ease: "easeInOut"
                        }}
                        style={{
                          background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                          filter: "blur(12px)",
                        }}
                      />
                      
                      {/* Hover glow effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
              
              {/* Mobile About Section */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: (links.length + products.length + 1) * 0.1 }}
                className="pt-2 border-t border-white/10"
              >
                <div className="px-3 py-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  About
                </div>
                {aboutItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: (links.length + products.length + index + 2) * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "relative flex items-center gap-2 py-2 px-3 text-sm font-medium rounded-lg transition-all duration-300 group",
                        pathname === item.href 
                          ? "text-white" 
                          : "text-neutral-300 hover:text-white"
                      )}
                    >
                      {item.icon && <item.icon className="h-4 w-4 text-brand.violet" />}
                      <span className="relative z-10">{item.label}</span>
                      
                      {/* Subtle pulsing glow for active item */}
                      <motion.div
                        className="absolute inset-0 rounded-lg"
                        initial={false}
                        animate={{ 
                          opacity: pathname === item.href ? 1 : 0,
                          scale: pathname === item.href ? 1 : 0.8
                        }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        style={{
                          background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                          filter: "blur(8px)",
                        }}
                      />
                      
                      {/* Pulsing animation for active item */}
                      <motion.div
                        className="absolute inset-0 rounded-lg"
                        initial={false}
                        animate={{ 
                          opacity: pathname === item.href ? [0.3, 0.6, 0.3] : 0,
                          scale: pathname === item.href ? [1, 1.1, 1] : 1
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: pathname === item.href ? Infinity : 0,
                          ease: "easeInOut"
                        }}
                        style={{
                          background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                          filter: "blur(12px)",
                        }}
                      />
                      
                      {/* Hover glow effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
              
              {/* Mobile Resources Section */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: (links.length + products.length + aboutItems.length + 2) * 0.1 }}
                className="pt-2 border-t border-white/10"
              >
                <div className="px-3 py-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  Resources
                </div>
                {resourcesItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: (links.length + products.length + aboutItems.length + index + 3) * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "relative flex items-center gap-2 py-2 px-3 text-sm font-medium rounded-lg transition-all duration-300 group",
                        pathname === item.href 
                          ? "text-white" 
                          : "text-neutral-300 hover:text-white"
                      )}
                    >
                      {item.icon && <item.icon className="h-4 w-4 text-brand.violet" />}
                      <span className="relative z-10">{item.label}</span>
                      
                      {/* Subtle pulsing glow for active item */}
                      <motion.div
                        className="absolute inset-0 rounded-lg"
                        initial={false}
                        animate={{ 
                          opacity: pathname === item.href ? 1 : 0,
                          scale: pathname === item.href ? 1 : 0.8
                        }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        style={{
                          background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                          filter: "blur(8px)",
                        }}
                      />
                      
                      {/* Pulsing animation for active item */}
                      <motion.div
                        className="absolute inset-0 rounded-lg"
                        initial={false}
                        animate={{ 
                          opacity: pathname === item.href ? [0.3, 0.6, 0.3] : 0,
                          scale: pathname === item.href ? [1, 1.1, 1] : 1
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: pathname === item.href ? Infinity : 0,
                          ease: "easeInOut"
                        }}
                        style={{
                          background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                          filter: "blur(12px)",
                        }}
                      />
                      
                      {/* Hover glow effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
              
              {/* Mobile Contact Section */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: (links.length + products.length + aboutItems.length + resourcesItems.length + 3) * 0.1 }}
                className="pt-2 border-t border-white/10"
              >
                <div className="px-3 py-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  Contact
                </div>
                {contactItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: (links.length + products.length + aboutItems.length + resourcesItems.length + index + 4) * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "relative flex items-center gap-2 py-2 px-3 text-sm font-medium rounded-lg transition-all duration-300 group",
                        pathname === item.href 
                          ? "text-white" 
                          : "text-neutral-300 hover:text-white"
                      )}
                    >
                      {item.icon && <item.icon className="h-4 w-4 text-brand.violet" />}
                      <span className="relative z-10">{item.label}</span>
                      
                      {/* Subtle pulsing glow for active item */}
                      <motion.div
                        className="absolute inset-0 rounded-lg"
                        initial={false}
                        animate={{ 
                          opacity: pathname === item.href ? 1 : 0,
                          scale: pathname === item.href ? 1 : 0.8
                        }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        style={{
                          background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                          filter: "blur(8px)",
                        }}
                      />
                      
                      {/* Pulsing animation for active item */}
                      <motion.div
                        className="absolute inset-0 rounded-lg"
                        initial={false}
                        animate={{ 
                          opacity: pathname === item.href ? [0.3, 0.6, 0.3] : 0,
                          scale: pathname === item.href ? [1, 1.1, 1] : 1
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: pathname === item.href ? Infinity : 0,
                          ease: "easeInOut"
                        }}
                        style={{
                          background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                          filter: "blur(12px)",
                        }}
                      />
                      
                      {/* Hover glow effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
              
              {/* Mobile FAQ Section */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: (links.length + products.length + aboutItems.length + resourcesItems.length + contactItems.length + 4) * 0.1 }}
                className="pt-2 border-t border-white/10"
              >
                <div className="px-3 py-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  FAQ
                </div>
                {faqItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: (links.length + products.length + aboutItems.length + resourcesItems.length + contactItems.length + index + 5) * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "relative flex items-center gap-2 py-2 px-3 text-sm font-medium rounded-lg transition-all duration-300 group",
                        pathname === item.href 
                          ? "text-white" 
                          : "text-neutral-300 hover:text-white"
                      )}
                    >
                      {item.icon && <item.icon className="h-4 w-4 text-brand.violet" />}
                      <span className="relative z-10">{item.label}</span>
                      
                      {/* Subtle pulsing glow for active item */}
                      <motion.div
                        className="absolute inset-0 rounded-lg"
                        initial={false}
                        animate={{ 
                          opacity: pathname === item.href ? 1 : 0,
                          scale: pathname === item.href ? 1 : 0.8
                        }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        style={{
                          background: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)",
                          filter: "blur(8px)",
                        }}
                      />
                      
                      {/* Pulsing animation for active item */}
                      <motion.div
                        className="absolute inset-0 rounded-lg"
                        initial={false}
                        animate={{ 
                          opacity: pathname === item.href ? [0.3, 0.6, 0.3] : 0,
                          scale: pathname === item.href ? [1, 1.1, 1] : 1
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: pathname === item.href ? Infinity : 0,
                          ease: "easeInOut"
                        }}
                        style={{
                          background: "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)",
                          filter: "blur(12px)",
                        }}
                      />
                      
                      {/* Hover glow effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-brand.violet/10 to-brand.pink/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
              
              {/* Mobile Auth Section */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: (links.length + products.length + aboutItems.length + resourcesItems.length + contactItems.length + faqItems.length + 5) * 0.1 }}
                className="pt-4 border-t border-white/10"
              >
                <div className="px-3 py-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">
                  Account
                </div>
                <div className="flex gap-2 px-3">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: (links.length + products.length + aboutItems.length + resourcesItems.length + contactItems.length + faqItems.length + 6) * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1"
                  >
                    <Link
                      href="/auth"
                      onClick={() => setOpen(false)}
                      className="relative cta-glow button-hover w-full inline-flex items-center justify-center gap-2 rounded-xl border border-brand.violet/30 bg-gradient-to-r from-brand.violet/20 via-brand.pink/20 to-brand.violet/20 backdrop-blur-sm px-4 py-3 text-sm font-medium text-white hover:border-brand.violet/50 hover:from-brand.violet/30 hover:via-brand.pink/30 hover:to-brand.violet/30 transition-all duration-300 shadow-lg hover:shadow-2xl"
                    >
                      Sign In
                    </Link>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: (links.length + products.length + aboutItems.length + resourcesItems.length + contactItems.length + faqItems.length + 7) * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1"
                  >
                    <Link
                      href="/auth"
                      onClick={() => setOpen(false)}
                      className="relative cta-glow button-hover w-full inline-flex items-center justify-center gap-2 rounded-xl border border-brand.pink/30 bg-gradient-to-r from-brand.pink/20 via-brand.violet/20 to-brand.pink/20 backdrop-blur-sm px-4 py-3 text-sm font-medium text-white hover:border-brand.pink/50 hover:from-brand.pink/30 hover:via-brand.violet/30 hover:to-brand.pink/30 transition-all duration-300 shadow-lg hover:shadow-2xl"
                    >
                      Sign Up
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
              
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-brand-gradient to-transparent opacity-60" />
    </motion.header>
  );
}
