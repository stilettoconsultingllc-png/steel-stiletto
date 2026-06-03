"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-brown text-sm font-bold tracking-widest uppercase mb-4">
            Ready to Build Something Real?
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-navy mb-6 leading-tight">
            Your Business Should Work
            <br />
            Harder Than You Do.
          </h2>
          <p className="text-navy/60 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Book a free discovery call. We&apos;ll look at where your business is
            bleeding time and money, and show you exactly what we&apos;d build to fix
            it.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-10 py-5 bg-brown text-white font-bold text-xl rounded hover:bg-brown/80 transition-all duration-200 hover:scale-105 shadow-lg"
            >
              Book Your Free Call
            </Link>
            <a
              href="tel:8039454013"
              className="w-full sm:w-auto px-10 py-5 border-2 border-navy text-navy font-bold text-xl rounded hover:bg-navy hover:text-white transition-all duration-200 hover:scale-105"
            >
              Call 803-945-4013
            </a>
          </div>
          <p className="text-navy/40 text-sm mt-6">
            No obligation. No sales pressure. Just a straight conversation about
            your business.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
