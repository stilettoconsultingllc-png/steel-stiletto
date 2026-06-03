"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Marcus T.",
    company: "Pinnacle Roofing, Columbia SC",
    quote:
      "I was running a $600K roofing company out of my head and two spiral notebooks. Steel & Stiletto came in, built out my GHL, set up my bid templates, and automated my follow-up. Within 60 days I closed three jobs I would have let slip through because I didn't have time to chase them. Best money I've spent on this business.",
  },
  {
    name: "Danielle R.",
    company: "DRW Renovations, Greenville SC",
    quote:
      "I kept getting told to 'invest in your business' but nobody could tell me what that actually looked like. The revenue recovery audit alone showed me I'd undercharged by $22,000 in one quarter. That's not a mistake I make anymore. The pricing templates changed how I estimate everything.",
  },
  {
    name: "Bryan K.",
    company: "K-Built Construction, Lexington SC",
    quote:
      "I'm a one-man operation and I was drowning in admin. The automation system they set up handles my new lead messages, sends estimates automatically, and follows up three times if I don't. I went from losing leads to having a 63% close rate on warm inquiries. I don't know how I ran without it.",
  },
];

export default function Testimonials() {
  return (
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
            Real Results
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
            Contractors Who Stopped Winging It
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            These aren&apos;t startup bros. These are trades business owners who
            made a decision to run their business like a business.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="bg-white/5 border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-all duration-300"
            >
              <div className="text-brown text-4xl font-serif mb-4">&ldquo;</div>
              <p className="text-white/80 leading-relaxed mb-8 italic">
                {t.quote}
              </p>
              <div className="border-t border-white/10 pt-5">
                <div className="font-bold text-white">{t.name}</div>
                <div className="text-brown text-sm">{t.company}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
