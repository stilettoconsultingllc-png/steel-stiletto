"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "Is this therapy?",
    a: "No — Ascendher is coaching, not therapy or medical care. She's here for growth, momentum, and clarity. If something deeper surfaces, she'll gently encourage you toward a licensed professional.",
  },
  {
    q: "Is it really AI, or a person?",
    a: "It's AI — and that's the magic. She's available instantly, remembers everything, never judges, and costs a fraction of traditional coaching. Thoughtfully designed by real coaches and women who've been there.",
  },
  {
    q: "How private is it?",
    a: "Deeply. Your reflections are yours. We build privacy-first, we never sell your data, and your conversations stay between you and Ascendher.",
  },
  {
    q: "What does it cost?",
    a: "Pricing is being finalized for launch — but founding-members on the waitlist lock in our lowest rate for life. Far less than a single session with a human coach.",
  },
  {
    q: "When does it launch?",
    a: "We're opening a private beta to the founding circle soon. Join the waitlist and you'll be among the very first invited in.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mb-12 text-center">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-ascend-gold">
            Questions
          </p>
          <h2 className="font-fraunces text-4xl font-light text-ascend-cream md:text-[3rem]">
            The honest answers.
          </h2>
        </Reveal>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-fraunces text-xl font-medium text-ascend-cream md:text-2xl">
                    {f.q}
                  </span>
                  <span
                    className={`shrink-0 text-2xl text-ascend-gold transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 pr-10 text-[15px] font-light leading-relaxed text-ascend-cream/65">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
