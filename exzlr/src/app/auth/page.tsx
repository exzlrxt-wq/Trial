"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Mail, Lock, Eye, EyeOff, User, LogIn, UserPlus } from "lucide-react";
import { TextGlow } from "@/components/text-glow";

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    confirmPassword: ""
  });

  const handleDemoLogin = () => {
    // Simulate demo login
    localStorage.setItem("demoUser", "true");
    router.push("/dashboard");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For demo purposes, just redirect to dashboard
    localStorage.setItem("demoUser", "true");
    router.push("/dashboard");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 antialiased relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-brand.violet/20 via-transparent to-brand.pink/20 blur-2xl scale-110" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand.violet/15 via-transparent to-brand.pink/15 blur-xl scale-105" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand.violet/10 to-transparent blur-3xl scale-125" />
      </div>

      {/* Mouse trail background */}
      <div 
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          backgroundImage: "radial-gradient(1200px circle at 10% 10%, rgba(99,102,241,0.22), transparent 40%), radial-gradient(900px circle at 90% 30%, rgba(236,72,153,0.12), transparent 40%)"
        }}
      />

      <div className="container-lux pt-16 pb-10">
        <div className="flex items-center justify-center min-h-[80vh]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-md"
          >
            {/* Header */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center mb-8"
            >
              <motion.h1 
                className="text-4xl sm:text-5xl font-semibold tracking-tight mb-4"
                whileHover={{ scale: 1.02 }}
              >
                <TextGlow glowColor="rgba(139, 92, 246, 0.8)" glowIntensity={1.5}>
                  <motion.span
                    className="bg-clip-text text-transparent"
                    animate={{
                      backgroundImage: [
                        "linear-gradient(45deg, #ffffff, #2d1b69, #7c3aed, #2d1b69, #ffffff)",
                        "linear-gradient(45deg, #2d1b69, #7c3aed, #ffffff, #7c3aed, #2d1b69)",
                        "linear-gradient(45deg, #7c3aed, #ffffff, #2d1b69, #ffffff, #7c3aed)",
                        "linear-gradient(45deg, #ffffff, #2d1b69, #7c3aed, #2d1b69, #ffffff)"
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
                    Welcome to Exzlr
                  </motion.span>
                </TextGlow>
              </motion.h1>
              
              {/* Animated underline */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                className="h-1 bg-gradient-to-r from-brand.violet via-brand.pink to-brand.violet mt-2 origin-center"
              />

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="mt-4 text-neutral-300 text-lg"
              >
                {isLogin ? "Sign in to your account" : "Create your account"}
              </motion.p>
            </motion.div>

            {/* Auth Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="grad-border rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur p-8 relative overflow-hidden shadow-2xl">
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-purple-900/20 via-black/40 to-purple-800/20 backdrop-blur-sm" />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-purple-500/5 to-transparent" />
                
                <div className="relative z-10">
                  {/* Toggle Buttons */}
                  <motion.div 
                    className="flex mb-8 bg-neutral-800/50 rounded-lg p-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <motion.button
                      onClick={() => setIsLogin(true)}
                      className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-300 ${
                        isLogin 
                          ? "text-white bg-gradient-to-r from-brand.violet/20 to-brand.pink/20" 
                          : "text-neutral-400 hover:text-white"
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center justify-center gap-2">
                        <LogIn className="h-4 w-4" />
                        Sign In
                      </div>
                    </motion.button>
                    <motion.button
                      onClick={() => setIsLogin(false)}
                      className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-300 ${
                        !isLogin 
                          ? "text-white bg-gradient-to-r from-brand.violet/20 to-brand.pink/20" 
                          : "text-neutral-400 hover:text-white"
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center justify-center gap-2">
                        <UserPlus className="h-4 w-4" />
                        Sign Up
                      </div>
                    </motion.button>
                  </motion.div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {!isLogin && (
                      <div>
                        <label className="block text-sm font-medium text-neutral-300 mb-2">
                          Full Name
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-400" />
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 bg-neutral-800/50 border border-white/10 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:border-brand.violet/50 focus:ring-1 focus:ring-brand.violet/20 transition-all duration-300"
                            placeholder="Enter your full name"
                            required={!isLogin}
                          />
                        </div>
                      </div>
                    )}

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: isLogin ? 0.8 : 1 }}
                    >
                      <label className="block text-sm font-medium text-neutral-300 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 bg-neutral-800/50 border border-white/10 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:border-brand.violet/50 focus:ring-1 focus:ring-brand.violet/20 transition-all duration-300"
                          placeholder="Enter your email"
                          required
                        />
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: isLogin ? 1 : 1.2 }}
                    >
                      <label className="block text-sm font-medium text-neutral-300 mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-400" />
                        <input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-12 py-3 bg-neutral-800/50 border border-white/10 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:border-brand.violet/50 focus:ring-1 focus:ring-brand.violet/20 transition-all duration-300"
                          placeholder="Enter your password"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-white transition-colors duration-200"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </motion.div>

                    {!isLogin && (
                      <div>
                        <label className="block text-sm font-medium text-neutral-300 mb-2">
                          Confirm Password
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-400" />
                          <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 bg-neutral-800/50 border border-white/10 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:border-brand.violet/50 focus:ring-1 focus:ring-brand.violet/20 transition-all duration-300"
                            placeholder="Confirm your password"
                            required={!isLogin}
                          />
                        </div>
                      </div>
                    )}

                    {/* Submit Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: isLogin ? 1.2 : 1.6 }}
                      whileHover={{ 
                        scale: 1.02,
                        y: -2,
                        boxShadow: "0 15px 30px rgba(139, 92, 246, 0.4), 0 0 20px rgba(139, 92, 246, 0.3)"
                      }}
                      whileTap={{ scale: 0.98 }}
                      className="relative"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-brand.violet/20 to-brand.pink/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <button
                        type="submit"
                        className="relative cta-glow button-hover w-full inline-flex items-center justify-center gap-2 rounded-xl border border-brand.violet/30 bg-gradient-to-r from-brand.violet/20 via-brand.pink/20 to-brand.violet/20 backdrop-blur-sm px-6 py-4 text-sm font-medium text-white hover:border-brand.violet/50 hover:from-brand.violet/30 hover:via-brand.pink/30 hover:to-brand.violet/30 transition-all duration-300 shadow-lg hover:shadow-2xl"
                      >
                        <TextGlow glowColor="rgba(139, 92, 246, 0.8)" glowIntensity={1.5}>
                          {isLogin ? "Sign In" : "Create Account"}
                        </TextGlow>
                        <motion.div
                          whileHover={{ x: 2, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          <ArrowRight className="h-4 w-4" />
                        </motion.div>
                      </button>
                    </motion.div>
                  </form>

                  {/* Demo Login Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: isLogin ? 1.4 : 1.8 }}
                    className="mt-6"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-white/10" />
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-neutral-900 text-neutral-400">Or</span>
                      </div>
                    </div>

                    <motion.div
                      whileHover={{ 
                        scale: 1.02,
                        y: -2,
                        boxShadow: "0 15px 30px rgba(236, 72, 153, 0.4), 0 0 20px rgba(236, 72, 153, 0.3)"
                      }}
                      whileTap={{ scale: 0.98 }}
                      className="mt-4 relative"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-brand.pink/20 to-brand.violet/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <button
                        onClick={handleDemoLogin}
                        className="relative cta-glow button-hover w-full inline-flex items-center justify-center gap-2 rounded-xl border border-brand.pink/30 bg-gradient-to-r from-brand.pink/20 via-brand.violet/20 to-brand.pink/20 backdrop-blur-sm px-6 py-4 text-sm font-medium text-white hover:border-brand.pink/50 hover:from-brand.pink/30 hover:via-brand.violet/30 hover:to-brand.pink/30 transition-all duration-300 shadow-lg hover:shadow-2xl"
                      >
                        <TextGlow glowColor="rgba(236, 72, 153, 0.8)" glowIntensity={1.5}>
                          Try Demo Login
                        </TextGlow>
                        <motion.div
                          whileHover={{ x: 2, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          <ArrowRight className="h-4 w-4" />
                        </motion.div>
                      </button>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
