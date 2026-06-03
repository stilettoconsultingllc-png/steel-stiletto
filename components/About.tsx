"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="bg-navy rounded-2xl p-12 text-white relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(139,94,60,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(139,94,60,0.3) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />
              <div className="relative z-10">
                <p className="text-brown text-sm font-bold tracking-widest uppercase mb-4">
                  The Company
                </p>
                <h3 className="text-3xl font-bold mb-6">
                  We&apos;ve Swung the Hammer.
                  <br />
                  Now We Run the Numbers.
                </h3>
                <p className="text-white/70 leading-relaxed mb-6">
                  Steel &amp; Stiletto Consulting was built by someone who has
                  lived the trades — not just studied them. With 40 years of
                  hands-on experience across roofing, construction, and
                  contracting, we know what it costs when your business isn&apos;t
                  systemized: missed bids, slow payments, crews waiting on
                  direction, and owners burning out.
                </p>
                <p className="text-white/70 leading-relaxed">
                  The &quot;Steel&quot; is the backbone of the trades. The
                  &quot;Stiletto&quot; is the precision and strategy it takes to
                  actually run a profitable business. That&apos;s the combination
                  we bring to every client engagement.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-brown text-sm font-bold tracking-widest uppercase mb-4">
              Why It Works
            </p>
            <h2 className="text-4xl font-bold text-navy mb-6">
              We Don&apos;t Consult From a Classroom
            </h2>
            <p className="text-navy/60 leading-relaxed mb-6">
              Every tool, template, and system we sell is something we&apos;ve
              used ourselves in real businesses. We&apos;re not consultants who
              studied the trades — we&apos;re trade veterans who got serious
              about business.
            </p>
            <p className="text-navy/60 leading-relaxed mb-8">
              Based in Newberry, SC, we work primarily with solo operators and
              small contracting crews in the roofing, construction, and home
              services space — businesses doing $300K–$3M that need better
              systems, not more hustle.
            </p>
            <ul className="space-y-3 mb-10">
              {[
                "Real experience across roofing, construction, and home services",
                "Systems built for contractors, not corporate boardrooms",
                "Fast implementation — no six-month consulting projects",
                "You own everything we build for you",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-navy/70">
                  <span className="text-brown font-bold mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="inline-block px-8 py-4 bg-brown text-white font-bold rounded hover:bg-brown/80 transition-all duration-200 hover:scale-105"
            >
              Our Full Story
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
