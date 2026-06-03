"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Footer from "@/components/Footer";

const values = [
  {
    title: "We Build, We Don't Theorize",
    description:
      "Every system we sell is one we've used. We don't recommend tools we haven't tested or frameworks we found in a book. If it's in our offer, it works.",
  },
  {
    title: "You Own What We Build",
    description:
      "We hate vendor lock-in. Every template, doc, automation, and system belongs to you the day it's done. No subscriptions to us to keep access.",
  },
  {
    title: "Fast or Don't Bother",
    description:
      "Contractors don't have six months for a consulting engagement to play out. We scope tight, build fast, and get you results inside 30–60 days.",
  },
  {
    title: "Straight Talk Only",
    description:
      "If your pricing is wrong, we'll say it. If your follow-up process is broken, we'll show you exactly how. No softening the truth to keep the relationship comfortable.",
  },
];

export default function AboutPage() {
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
              About Us
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              We&apos;ve Worked the Trades.
              <br />
              Now We Fix the Business.
            </h1>
            <p className="text-white/60 text-xl max-w-2xl mx-auto leading-relaxed">
              Steel &amp; Stiletto Consulting exists because too many skilled
              contractors are running excellent work inside broken businesses.
              We fix the business.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-brown text-sm font-bold tracking-widest uppercase mb-4">
                The Origin
              </p>
              <h2 className="text-4xl font-bold text-navy mb-6">
                Why We Started Steel &amp; Stiletto
              </h2>
              <div className="space-y-5 text-navy/60 leading-relaxed">
                <p>
                  After 40 years working in the roofing and construction
                  industry — on the roof, in the field, and behind the desk —
                  the pattern became impossible to ignore: trades business
                  owners are some of the hardest-working, most skilled people
                  in any industry. And most of them are running their companies
                  on instinct and luck.
                </p>
                <p>
                  The problem isn&apos;t skill. It never is. The problem is
                  systems. Lead tracking in your head. Bids on napkins. Follow-up
                  when you remember to. Crew managed by text thread. Invoices
                  sent whenever you get around to it.
                </p>
                <p>
                  Steel &amp; Stiletto was built to close that gap. We bring the
                  operational backbone — the AI systems, the coaching, the
                  templates, the documents — so contractors can stop running
                  like a startup and start running like the businesses they
                  actually are.
                </p>
                <p>
                  The name means something. &quot;Steel&quot; is the backbone of
                  the trades — the raw material, the hard work, the physical
                  reality of what you build. &quot;Stiletto&quot; is the precision
                  and strategy you need to actually profit from it. Both are
                  necessary. Neither alone is enough.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <div className="bg-navy rounded-xl p-8 text-white">
                <p className="text-brown text-sm font-bold tracking-widest uppercase mb-3">
                  The Founder
                </p>
                <h3 className="text-2xl font-bold mb-4">
                  Built From the Ground Up
                </h3>
                <p className="text-white/70 leading-relaxed mb-4">
                  Our founder brings 40 years of trades experience across
                  roofing, construction, and home services — plus the hard-won
                  knowledge of what it takes to run multiple active businesses
                  simultaneously as a solo operator.
                </p>
                <p className="text-white/70 leading-relaxed">
                  That experience spans hands-on field work, project management,
                  sales, subcontractor coordination, and business ownership.
                  Steel &amp; Stiletto is based in Newberry, SC, and serves
                  contractors across the Southeast who are ready to stop
                  winging it.
                </p>
              </div>

              <div className="border border-gray-100 rounded-xl p-8 shadow-sm">
                <p className="text-brown text-sm font-bold tracking-widest uppercase mb-3">
                  By the Numbers
                </p>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: "40+", label: "Years in the Trades" },
                    { value: "3", label: "Active Businesses" },
                    { value: "100%", label: "Solo Operator Focus" },
                    { value: "SE", label: "Serving the Southeast" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="text-3xl font-bold text-navy">
                        {stat.value}
                      </div>
                      <div className="text-navy/50 text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-brown text-sm font-bold tracking-widest uppercase mb-3">
              How We Work
            </p>
            <h2 className="text-4xl font-bold text-white">Our Principles</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white/5 border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-white/60 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-brown text-sm font-bold tracking-widest uppercase mb-4">
              Our Mission
            </p>
            <h2 className="text-4xl font-bold text-navy mb-6">
              Every Skilled Contractor Deserves
              a Business That Works
            </h2>
            <p className="text-navy/60 text-xl leading-relaxed mb-10">
              We believe the gap between a skilled tradesman and a profitable
              business owner is not talent — it&apos;s systems. Our job is to close
              that gap, one contractor at a time, until every person who
              actually knows how to do the work is also making real money doing
              it.
            </p>
            <Link
              href="/contact"
              className="inline-block px-10 py-4 bg-brown text-white font-bold text-lg rounded hover:bg-brown/80 transition-all duration-200 hover:scale-105"
            >
              Work With Us
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
