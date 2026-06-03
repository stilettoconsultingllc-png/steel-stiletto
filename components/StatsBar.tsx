"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "40 Years", label: "in the Trades" },
  { value: "3 Active", label: "Businesses Running" },
  { value: "$8,000", label: "Starting System Price" },
  { value: "100%", label: "Solo Operator Focus" },
];

export default function StatsBar() {
  return (
    <section className="py-16 bg-navy">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`text-center py-8 px-4 ${
                i < stats.length - 1
                  ? "border-r border-brown/40 last:border-r-0"
                  : ""
              }`}
            >
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-brown text-sm font-semibold tracking-wide uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
