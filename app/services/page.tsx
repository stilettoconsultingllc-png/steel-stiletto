"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Footer from "@/components/Footer";

const services = [
  {
    icon: "⚙️",
    title: "Automation & AI Systems",
    price: "Starting at $8,000",
    description:
      "This is the flagship offering — a fully custom automation system built around your specific business. We map out every repetitive task you're doing manually, then build AI-powered workflows to handle them for you.",
    includes: [
      "New lead intake and auto-response (text + email within 60 seconds)",
      "Estimate delivery automation",
      "3-touch follow-up sequences for unresponsive leads",
      "Job completion review request automation",
      "Monthly reporting dashboard",
      "30-day post-launch support",
    ],
    cta: "Book a Discovery Call",
  },
  {
    icon: "🎯",
    title: "Contractor Coaching",
    price: "$500/mo — 3 month minimum",
    description:
      "One-on-one business coaching built for trades owners. We meet weekly, dig into your numbers, your sales process, your team, and your goals. You get direct access to someone who has actually run contracting businesses.",
    includes: [
      "Weekly 60-minute strategy calls",
      "Pricing and margin analysis",
      "Sales process review and scripting",
      "Crew and subcontractor management frameworks",
      "Custom action plan every 30 days",
      "Email/text access between sessions",
    ],
    cta: "Start Coaching",
  },
  {
    icon: "📋",
    title: "Bid & Pricing Templates",
    price: "$497 — one-time",
    description:
      "A complete bidding system built in the tools you already use (Google Sheets or Excel). Built on real contractor math — materials, labor, overhead, markup, and profit margin — so you stop guessing and start winning jobs at the right price.",
    includes: [
      "Roofing bid calculator with material breakdowns",
      "Labor cost estimator by trade type",
      "Overhead recovery formula",
      "Markup and margin calculator",
      "Customer-facing proposal template",
      "Video walkthrough of how to use each tool",
    ],
    cta: "Get the Templates",
  },
  {
    icon: "💰",
    title: "Revenue Recovery Program",
    price: "$1,500 — includes audit + implementation",
    description:
      "A systematic audit of your last 12 months of jobs to find money you left on the table — underpriced bids, unbilled change orders, skipped upsells, and payment delays. We document the leaks, then help you plug them.",
    includes: [
      "Full revenue audit of last 12 months",
      "Job-by-job margin analysis",
      "Change order tracking implementation",
      "Pricing correction recommendations",
      "Collections and payment process review",
      "Written recovery plan with 90-day targets",
    ],
    cta: "Find My Leaks",
  },
  {
    icon: "📁",
    title: "Business Formation Docs",
    price: "$750 — complete package",
    description:
      "The legal and operational paperwork your contracting business needs to operate protected. Written in plain English, reviewed for trades-specific scenarios, and customizable to your state and business structure.",
    includes: [
      "Master contractor agreement",
      "Subcontractor agreement with lien protection",
      "Scope of work template (editable)",
      "Change order authorization form",
      "Material payment waiver",
      "Onboarding packet for new subs",
    ],
    cta: "Get the Doc Pack",
  },
  {
    icon: "🛠️",
    title: "GHL Setup & Management",
    price: "Setup: $2,500 | Management: $350/mo",
    description:
      "GoHighLevel is the most powerful all-in-one CRM for contractors — when it's configured correctly. We handle everything from pipeline setup to automation builds to reputation management. You focus on closing jobs; GHL handles the rest.",
    includes: [
      "Full CRM pipeline buildout",
      "Lead capture forms and landing pages",
      "Automated follow-up sequences",
      "Review request campaigns",
      "Calendar and booking integration",
      "Monthly optimization and reporting (management plan)",
    ],
    cta: "Set Up My GHL",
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

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-navy pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-brown text-sm font-bold tracking-widest uppercase mb-4">
              Services &amp; Pricing
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Everything Your Business
              <br />
              Needs to Run Right
            </h1>
            <p className="text-white/60 text-xl max-w-2xl mx-auto leading-relaxed">
              No retainer traps. No mystery pricing. Every service is scoped,
              priced, and delivered with a clear outcome.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="border border-gray-100 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="bg-navy p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{service.icon}</div>
                    <span className="text-brown font-bold text-sm bg-brown/10 px-3 py-1 rounded">
                      {service.price}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    {service.title}
                  </h3>
                </div>
                <div className="p-8">
                  <p className="text-navy/60 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <h4 className="font-bold text-navy mb-4 text-sm uppercase tracking-wide">
                    What&apos;s Included:
                  </h4>
                  <ul className="space-y-2 mb-8">
                    {service.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-navy/60 text-sm"
                      >
                        <span className="text-brown font-bold mt-0.5">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="inline-block w-full text-center px-6 py-3 bg-brown text-white font-bold rounded hover:bg-brown/80 transition-all duration-200"
                  >
                    {service.cta}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-navy">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Not Sure Which Service Is Right?
            </h2>
            <p className="text-white/60 text-lg mb-8">
              Book a free 30-minute discovery call. We&apos;ll listen to where you
              are, identify the biggest gap, and recommend the right starting
              point — no pressure.
            </p>
            <Link
              href="/contact"
              className="inline-block px-10 py-4 bg-brown text-white font-bold text-lg rounded hover:bg-brown/80 transition-all duration-200 hover:scale-105"
            >
              Book a Free Call
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
