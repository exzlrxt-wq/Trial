"use client";

import { motion } from "framer-motion";

const faqs = [
  {
    q: "What services does the organisation provide?",
    a: "We build opinionated SaaS platforms, automation workflows, and modern web solutions with AI-native capabilities.",
  },
  {
    q: "Who is it for?",
    a: "Founders and teams who want fast time-to-value, strong cloud foundations, and delightful product UX.",
  },
  {
    q: "Do you work with existing products?",
    a: "Yes. We modernize codebases, implement CI/CD, observability, and multi-tenant patterns without disrupting delivery.",
  },
  {
    q: "How do we start?",
    a: "Reach out via the contact form. We’ll schedule a short discovery call and propose a pragmatic plan.",
  },
];

export default function FAQPage() {
  return (
    <section className="container-lux py-16">
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-3xl sm:text-4xl font-semibold"
      >
        Frequently Asked Questions
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.05 }}
        className="mt-4 text-neutral-300 max-w-2xl"
      >
        Answers to common questions about our services and how we work.
      </motion.p>

      <div className="mt-10 grid gap-4 max-w-2xl">
        {faqs.map((f, i) => (
          <motion.details
            key={f.q}
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.05 * i }}
            className="grad-border rounded-lg border border-white/10 bg-neutral-900/50 backdrop-blur p-4"
          >
            <summary className="cursor-pointer select-none font-medium">
              {f.q}
            </summary>
            <p className="mt-2 text-sm text-neutral-300">{f.a}</p>
          </motion.details>
        ))}
      </div>
    </section>
  );
}


