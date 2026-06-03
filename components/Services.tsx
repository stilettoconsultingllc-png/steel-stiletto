"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const services = [
  {
    icon: "⚙️",
    title: "Automation & AI Systems",
    description:
      "We build custom AI-powered workflows that handle lead follow-up, job scheduling, estimate delivery, and customer communication automatically. Stop doing manually what a system can do 24/7.",
  },
  {
    icon: "🎯",
    title: "Contractor Coaching",
    description:
      "One-on-one coaching built specifically for trades business owners. We tackle pricing strategy, crew management, sales process, and growth planning — no generic business advice, just what actually works in the field.",
  },
  {
    icon: "📋",
    title: "Bid & Pricing Templates",
    description:
      "Done-for-you bidding templates that protect your margins and look professional to customers. Built on real contractor math, not guesswork. Know your numbers every single time.",
  },
  {
    icon: "💰",
    title: "Revenue Recovery Program",
    description:
      "If you're leaving money on the table with slow follow-up, unbilled change orders, or underpriced jobs, we find it and fix it. Most clients recover more than their consulting fee in the first 90 days.",
  },
  {
    icon: "📁",
    title: "Business Formation Docs",
    description:
      "Contracts, subcontractor agreements, lien waivers, scope of work templates — the legal and operational paperwork your business needs to run protected. Built for the trades, written in plain English.",
  },
  {
    icon: "🛠️",
    title: "GHL Setup & Management",
    description:
      "GoHighLevel is the most powerful CRM for contractors — when it's set up right. We build and manage your entire GHL system: pipelines, automations, landing pages, and review campaigns. Done for you.",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-brown text-sm font-bold tracking-widest uppercase mb-3">
            What We Do
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-5">
            Systems That Make Your Business Run
          </h2>
          <p className="text-lg text-navy/60 max-w-2xl mx-auto">
            Every service is built around one goal: get you out of the weeds
            and into the CEO seat you earned.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="group p-8 bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-t-brown"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-navy mb-3">
                {service.title}
              </h3>
              <p className="text-navy/60 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-14"
        >
          <Link
            href="/services"
            className="inline-block px-8 py-4 bg-navy text-white font-bold text-lg rounded hover:bg-navy/80 transition-all duration-200 hover:scale-105"
          >
            View All Services &amp; Pricing
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
