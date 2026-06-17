"use client";

import { motion } from "framer-motion";
import WaitlistForm from "./WaitlistForm";

const ease = [0.22, 1, 0.36, 1] as const;

function reveal(delay: number) {
  return {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease, delay },
  };
}

export default function Hero() {
  return (
    <section
      id="top"
      className="ascend-grain relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-28"
    >
      {/* Dawn gradient field */}
      <div
        aria-hidden
        className="animate-dawn-drift pointer-events-none absolute inset-0 -z-10 opacity-[0.85]"
        style={{ background: "var(--dawn)" }}
      />
      {/* Vignette to seat the type */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 35%, transparent 35%, rgba(20,15,27,0.55) 100%)",
        }}
      />
      {/* Fine hairline horizon */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-px w-[140%] -translate-x-1/2 -translate-y-1/2 rotate-[-4deg] bg-gradient-to-r from-transparent via-ascend-gold/20 to-transparent"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.p
          {...reveal(0.05)}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-ascend-gold/25 bg-white/[0.03] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-ascend-gold"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-ascend-rose" />
          Private beta · Founding members
        </motion.p>

        <motion.h1
          {...reveal(0.15)}
          className="font-fraunces text-[2.7rem] font-light leading-[1.04] tracking-[-0.02em] text-ascend-cream sm:text-6xl md:text-[4.6rem]"
        >
          For the woman
          <br />
          becoming her{" "}
          <span className="ascend-shimmer animate-shimmer italic">next self.</span>
        </motion.h1>

        <motion.p
          {...reveal(0.3)}
          className="mt-7 max-w-2xl text-lg font-light leading-relaxed text-ascend-cream/70 sm:text-xl"
        >
          Ascendher is your private, AI-powered life coach — a calm, intelligent
          companion that learns your story, builds growth plans around your real
          life, and keeps you moving forward. Available the moment you need her,
          at 2&nbsp;p.m. or 2&nbsp;a.m.
        </motion.p>

        <motion.div {...reveal(0.45)} className="mt-10 flex w-full flex-col items-center">
          <WaitlistForm source="hero" />
        </motion.div>

        <motion.div
          {...reveal(0.6)}
          className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-ascend-cream/55"
        >
          <span className="flex items-center gap-2">
            <span className="text-ascend-gold">✶</span> Founding-member pricing
          </span>
          <span className="hidden h-3 w-px bg-ascend-cream/15 sm:inline-block" />
          <span className="flex items-center gap-2">
            <span className="text-ascend-gold">✶</span> Private &amp; judgment-free
          </span>
          <span className="hidden h-3 w-px bg-ascend-cream/15 sm:inline-block" />
          <span className="flex items-center gap-2">
            <span className="text-ascend-gold">✶</span> Built by women, for women
          </span>
        </motion.div>
      </div>
    </section>
  );
}
