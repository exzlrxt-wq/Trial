"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const message = String(formData.get("message") || "");
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const json = await res.json();
      if (!res.ok || !json?.ok) throw new Error(json?.error || "Failed to send");
      setStatus("success");
      form.reset();
    } catch (err: any) {
      setStatus("error");
      setError(err?.message || "Something went wrong");
    }
  }

  return (
    <section className="container-lux py-16">
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-3xl sm:text-4xl font-semibold"
      >
        Get in Touch
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.05 }}
        className="mt-4 text-neutral-300 max-w-3xl"
      >
        We’d love to hear from you. For inquiries about SaaS solutions, partnerships, or early access to our upcoming services, reach out below.
      </motion.p>

      <motion.form
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mt-10 grid gap-4 max-w-xl card-3d p-6"
        onSubmit={onSubmit}
      >
        <div>
          <label htmlFor="name" className="block text-sm text-neutral-300">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            className="mt-1 w-full rounded-md bg-neutral-900/60 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-luxury-500/40 transition-shadow"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm text-neutral-300">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-md bg-neutral-900/60 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-luxury-500/40 transition-shadow"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm text-neutral-300">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="mt-1 w-full rounded-md bg-neutral-900/60 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-luxury-500/40 transition-shadow resize-none"
            placeholder="Tell us a little about your needs"
          />
        </div>
        {status === "success" && (
          <p className="text-sm text-emerald-400">Thanks! Your message has been sent.</p>
        )}
        {status === "error" && (
          <p className="text-sm text-rose-400">{error}</p>
        )}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={status === "loading"}
            className="button-hover inline-flex items-center gap-2 rounded-lg bg-luxury-500/10 text-luxury-300 border border-luxury-500/20 px-5 py-2.5 text-sm hover:bg-luxury-500/20 disabled:opacity-60"
          >
            {status === "loading" ? "Sending…" : "Send Message"}
          </button>
        </div>
      </motion.form>
    </section>
  );
}
