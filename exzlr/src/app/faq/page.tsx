"use client";

import { motion } from "framer-motion";
import { TiltCard } from "@/components/tilt-card";
import { TextGlow } from "@/components/text-glow";
import { useEffect } from "react";

const faqSections = [
  {
    title: "General",
    faqs: [
      {
        q: "What is our platform?",
        a: "Our platform is a comprehensive SaaS ecosystem providing 9 powerful applications designed to streamline every aspect of your business operations. We build opinionated SaaS platforms, automation workflows, and modern web solutions with AI-native capabilities.",
      },
      {
        q: "Who is our platform for?",
        a: "Our platform is perfect for founders and teams who want fast time-to-value, strong cloud foundations, and delightful product UX. Whether you're a startup, growing business, or large enterprise, our suite adapts to your needs.",
      },
      {
        q: "How do I get started?",
        a: "Simply choose a subscription plan that fits your needs and start your free trial. You'll get immediate access to all 9 applications. No credit card required for the trial period.",
      },
      {
        q: "Do you offer custom solutions?",
        a: "Yes! We work with existing products to modernize codebases, implement CI/CD, observability, and multi-tenant patterns without disrupting delivery. Contact us for custom development needs.",
      },
    ]
  },
  {
    title: "Products & Features",
    faqs: [
      {
        q: "What applications are included in our platform?",
        a: "Our platform includes 9 powerful applications: ComplianceFlow (compliance management), ClientShelf (client portal), CarbonGreen (sustainability tracking), Onboardly (employee onboarding), Streamline (operations dashboard), MindGarden (AI-powered ideation), LeadFlow (lead management), CodeToWave (CI/CD automation), and Cymatrix (cybersecurity platform).",
      },
      {
        q: "Can I use individual applications separately?",
        a: "All applications are designed to work together seamlessly, but you can focus on specific apps that meet your immediate needs. The integrated ecosystem provides enhanced functionality when used together.",
      },
      {
        q: "Do the applications integrate with existing tools?",
        a: "Yes! Our applications offer extensive integration capabilities with popular business tools including CRM systems, project management platforms, communication tools, and cloud services. Enterprise plans include custom integration support.",
      },
      {
        q: "Is there a mobile app?",
        a: "Yes, mobile apps are included with all subscription plans, allowing you to access and manage your business operations on the go with full functionality.",
      },
      {
        q: "What AI capabilities do the applications have?",
        a: "Our applications feature AI-powered analytics, automated workflows, intelligent recommendations, predictive insights, and smart automation across all platforms. MindGarden specifically focuses on AI-powered ideation and project structuring.",
      },
    ]
  },
  {
    title: "Pricing & Billing",
    faqs: [
      {
        q: "How does the pricing work?",
        a: "We offer three subscription tiers: Starter ($29/month), Pro ($79/month), and Enterprise ($199/month). All plans include access to all 9 applications. Annual subscriptions save 17% compared to monthly billing.",
      },
      {
        q: "Is there a free trial?",
        a: "Yes! All plans come with a free trial period. No credit card required to start. You can explore all features and applications before committing to a subscription.",
      },
      {
        q: "What's included in each plan?",
        a: "Starter includes up to 5 team members and 10 projects per app. Pro includes up to 25 team members with unlimited projects, priority support, and API access. Enterprise includes unlimited everything plus 24/7 dedicated support and custom integrations.",
      },
      {
        q: "Can I change my plan later?",
        a: "Absolutely! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any billing differences.",
      },
      {
        q: "Are there any hidden fees?",
        a: "No hidden fees whatsoever. The subscription price includes access to all applications, support, updates, and mobile apps. Enterprise plans may include additional custom services.",
      },
      {
        q: "Do you offer enterprise discounts?",
        a: "Yes, we offer volume discounts for large organizations. Contact our sales team to discuss custom pricing for enterprise deployments with 100+ users.",
      },
    ]
  },
  {
    title: "Technical & Security",
    faqs: [
      {
        q: "How secure is my data?",
        a: "Security is our top priority. We use enterprise-grade encryption, SOC 2 compliance, GDPR readiness, HIPAA certification, ISO 27001 standards, and PCI DSS compliance. Cymatrix provides additional cybersecurity protection.",
      },
      {
        q: "Where is my data stored?",
        a: "Your data is stored in secure, geographically distributed cloud infrastructure with automatic backups and disaster recovery. We comply with data residency requirements for different regions.",
      },
      {
        q: "Do you offer API access?",
        a: "Yes! Pro and Enterprise plans include comprehensive API access, allowing you to integrate our applications with your existing systems and build custom workflows.",
      },
      {
        q: "What about uptime and reliability?",
        a: "We guarantee 99.9% uptime with enterprise-grade infrastructure. Enterprise customers receive SLA guarantees and 24/7 monitoring with immediate incident response.",
      },
      {
        q: "Can I export my data?",
        a: "Yes, you can export all your data at any time in standard formats (CSV, JSON, etc.). We believe in data portability and never lock you into our platform.",
      },
      {
        q: "Do you provide technical support?",
        a: "All plans include support, with priority support for Pro plans and 24/7 dedicated support for Enterprise customers. We also provide comprehensive documentation and training resources.",
      },
    ]
  },
  {
    title: "Support & Training",
    faqs: [
      {
        q: "What support options are available?",
        a: "Starter plans include basic support via email and documentation. Pro plans get priority support with faster response times. Enterprise customers receive 24/7 dedicated support with phone and chat options.",
      },
      {
        q: "Do you provide training?",
        a: "Yes! We offer comprehensive onboarding, video tutorials, webinars, and documentation. Enterprise customers receive custom training sessions and dedicated account management.",
      },
      {
        q: "How quickly do you respond to support requests?",
        a: "Response times vary by plan: Starter (24-48 hours), Pro (4-8 hours), Enterprise (1-2 hours for critical issues, 24/7 availability).",
      },
      {
        q: "Can I request new features?",
        a: "Absolutely! We actively collect feature requests from our community. Pro and Enterprise customers get priority consideration for feature requests and can influence our product roadmap.",
      },
      {
        q: "Do you offer white-label solutions?",
        a: "Yes, Enterprise plans include white-label options, allowing you to brand the applications with your company's identity and customize the user experience.",
      },
    ]
  }
];

// Function to generate proper section IDs that match navbar links
function getSectionId(title: string): string {
  const idMap: { [key: string]: string } = {
    'General': 'general',
    'Products & Features': 'products-features',
    'Pricing & Billing': 'pricing-billing',
    'Technical & Security': 'technical-security',
    'Support & Training': 'support-training'
  };
  
  return idMap[title] || title.toLowerCase().replace(/\s+/g, '-').replace(/&/g, '');
}

export default function FAQPage() {
  // Handle hash navigation for smooth scrolling to sections
  useEffect(() => {
    const handleHashNavigation = () => {
      const hash = window.location.hash;
      if (hash) {
        // Small delay to ensure page is fully loaded
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ 
              behavior: 'smooth',
              block: 'start'
            });
          }
        }, 100);
      }
    };

    // Handle initial hash
    handleHashNavigation();

    // Handle hash changes
    window.addEventListener('hashchange', handleHashNavigation);
    
    return () => {
      window.removeEventListener('hashchange', handleHashNavigation);
    };
  }, []);

  return (
    <section className="container-lux py-16">
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="font-['ABeeZee'] text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight"
      >
        <TextGlow glowColor="rgba(245, 158, 11, 0.9)" glowIntensity={1.2}>
          <motion.span 
            className="bg-clip-text text-transparent transition-all duration-300 hover:scale-105 inline-block"
            whileHover={{ scale: 1.05 }}
            animate={{
              backgroundImage: [
                "linear-gradient(45deg, #ffffff, #f97316, #facc15, #ffb347, #ffffff)",
                "linear-gradient(45deg, #f97316, #facc15, #ffffff, #facc15, #f97316)",
                "linear-gradient(45deg, #facc15, #ffffff, #ffb347, #ffffff, #facc15)",
                "linear-gradient(45deg, #ffffff, #f97316, #facc15, #ffb347, #ffffff)"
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
            Frequently Asked Questions
          </motion.span>
        </TextGlow>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.05 }}
        className="mt-4 text-neutral-300 max-w-2xl"
      >
        Comprehensive answers about our SaaS ecosystem, pricing, features, and support.
      </motion.p>

      <div className="mt-10 space-y-12">
        {faqSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1 * sectionIndex }}
          >
            <h2 id={getSectionId(section.title)} className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-2">
              {section.title}
            </h2>
            <div className="grid gap-4 max-w-4xl">
              {section.faqs.map((faq, faqIndex) => (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: 0.05 * faqIndex }}
          >
            <TiltCard 
              className="grad-border rounded-lg border border-white/10 bg-neutral-900/50 backdrop-blur p-4" 
              intensity={10}
            >
              <details>
                      <summary className="cursor-pointer select-none font-medium text-white hover:text-brand.violet transition-colors">
                        {faq.q}
                </summary>
                      <p className="mt-3 text-sm text-neutral-300 leading-relaxed">{faq.a}</p>
              </details>
            </TiltCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


