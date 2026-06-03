"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-navy flex items-center justify-center overflow-hidden">
      {/* Grid texture overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-brown/10 blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-brown text-sm font-bold tracking-widest uppercase mb-6">
            Contractor Business Consulting
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Built for the{" "}
            <span className="text-brown">Trades.</span>
            <br />
            Run Like a Business.
          </h1>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-10 leading-relaxed">
            AI systems and coaching for contractors who are done winging it.
            We build the back-end of your business so you can stop putting out
            fires and start stacking profit.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-brown text-white font-bold text-lg rounded hover:bg-brown/80 transition-all duration-200 hover:scale-105"
            >
              Work With Us
            </Link>
            <a
              href="tel:8039454013"
              className="w-full sm:w-auto px-8 py-4 border-2 border-white text-white font-bold text-lg rounded hover:bg-white hover:text-navy transition-all duration-200 hover:scale-105"
            >
              Call 803-945-4013
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-white/40 text-xs">
            <span>Scroll</span>
            <div className="w-0.5 h-8 bg-white/20 animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
