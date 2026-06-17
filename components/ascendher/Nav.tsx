"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "The experience", href: "#experience" },
  { label: "How it works", href: "#how" },
  { label: "Pillars", href: "#pillars" },
  { label: "Questions", href: "#faq" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/[0.06] bg-ascend-ink/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-baseline gap-[2px]" aria-label="Ascendher home">
          <span className="font-fraunces text-2xl font-semibold tracking-tight text-ascend-cream">
            Ascend
          </span>
          <span className="font-fraunces text-2xl font-semibold italic tracking-tight text-ascend-gold">
            her
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ascend-cream/60 transition-colors hover:text-ascend-cream"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#waitlist"
          className="rounded-full border border-ascend-gold/40 bg-ascend-gold/[0.06] px-5 py-2 text-sm font-semibold text-ascend-gold transition-colors hover:bg-ascend-gold hover:text-ascend-ink"
        >
          Join waitlist
        </a>
      </div>
    </header>
  );
}
