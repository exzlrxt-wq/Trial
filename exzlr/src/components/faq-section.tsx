"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown, Search, MessageCircle, Calendar } from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const faqData: FAQItem[] = [
  {
    id: 1,
    question: "What is our platform and how does it work?",
    answer: "Our platform is a comprehensive SaaS umbrella platform that provides 9 integrated business tools including AI automation, cloud infrastructure, compliance management, and more. Our platform centralizes all your business operations into one seamless ecosystem.",
    category: "General"
  },
  {
    id: 2,
    question: "How much does our platform cost?",
    answer: "We offer flexible pricing plans starting from $29/month for the Starter plan, $79/month for Pro, and custom Enterprise pricing. All plans include a 14-day free trial with no credit card required.",
    category: "Pricing"
  },
  {
    id: 3,
    question: "Can I integrate our platform with my existing tools?",
    answer: "Yes! Our platform integrates with over 200+ popular business tools including Slack, Salesforce, HubSpot, Zapier, and many more. Our API-first approach ensures seamless connectivity with your existing workflow.",
    category: "Integration"
  },
  {
    id: 4,
    question: "Is my data secure with our platform?",
    answer: "Absolutely. We're SOC2 Type II certified, GDPR compliant, and use enterprise-grade encryption. Your data is stored in secure AWS data centers with 99.9% uptime guarantee and regular security audits.",
    category: "Security"
  },
  {
    id: 5,
    question: "Do you offer customer support?",
    answer: "Yes! We provide 24/7 customer support via live chat, email, and phone. Pro and Enterprise customers get dedicated account managers and priority support with guaranteed response times.",
    category: "Support"
  },
  {
    id: 6,
    question: "Can I cancel my subscription anytime?",
    answer: "Yes, you can cancel your subscription at any time with no cancellation fees. Your access will continue until the end of your current billing period, and you can export all your data before cancellation.",
    category: "Billing"
  },
  {
    id: 7,
    question: "What's included in the free trial?",
    answer: "The 14-day free trial includes full access to all 9 products with no feature restrictions. You can invite team members, integrate with your existing tools, and experience the full power of our platform.",
    category: "Trial"
  },
  {
    id: 8,
    question: "How quickly can I get started?",
    answer: "You can be up and running in under 5 minutes! Simply sign up, complete our quick onboarding wizard, and start using any of our 9 products immediately. No complex setup required.",
    category: "Getting Started"
  },
  {
    id: 9,
    question: "Do you offer custom solutions for enterprises?",
    answer: "Yes! Our Enterprise plan includes custom integrations, dedicated infrastructure, white-labeling options, custom SLA agreements, and dedicated customer success managers to meet your specific business needs.",
    category: "Enterprise"
  },
  {
    id: 10,
    question: "What makes our platform different from competitors?",
    answer: "Unlike competitors who offer single-purpose tools, we provide a unified platform with 9 integrated products. This eliminates the need for multiple subscriptions, reduces integration complexity, and provides better data insights across your entire business.",
    category: "Competition"
  }
];

const categories = ["All", "General", "Pricing", "Integration", "Security", "Support", "Billing", "Trial", "Getting Started", "Enterprise", "Competition"];

export function FAQSection() {
  const [openItems, setOpenItems] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const filteredFAQs = faqData.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="py-20 bg-gradient-to-b from-neutral-950 to-black">
      <div className="container-lux">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Find answers to common questions about our platform, pricing, and features
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search FAQs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent backdrop-blur-sm"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-white text-black"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence>
            {filteredFAQs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="mb-4"
              >
                <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden backdrop-blur-sm">
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-white/5 transition-colors duration-300"
                  >
                    <div className="flex-1">
                      <h3 className="text-white font-medium text-lg mb-1">
                        {faq.question}
                      </h3>
                      <span className="text-xs text-neutral-400 bg-white/10 px-2 py-1 rounded-full">
                        {faq.category}
                      </span>
                    </div>
                    <motion.div
                      animate={{ rotate: openItems.includes(faq.id) ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-5 h-5 text-neutral-400" />
                    </motion.div>
                  </button>
                  
                  <AnimatePresence>
                    {openItems.includes(faq.id) && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-4">
                          <p className="text-neutral-300 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-neutral-400 mb-6">
            Still have questions? We're here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="flex items-center gap-2 px-8 py-3 bg-white text-black rounded-xl font-medium hover:bg-white/90 transition-colors duration-300">
              <MessageCircle className="w-4 h-4" />
              Contact Support
            </button>
            <button className="flex items-center gap-2 px-8 py-3 border border-white/30 text-white rounded-xl font-medium hover:bg-white/10 transition-colors duration-300">
              <Calendar className="w-4 h-4" />
              Schedule Demo
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
