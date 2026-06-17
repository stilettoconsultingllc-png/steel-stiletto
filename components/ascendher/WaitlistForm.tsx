"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Status = "idle" | "loading" | "success" | "error";

export default function WaitlistForm({
  source = "landing",
  variant = "dark",
}: {
  source?: string;
  variant?: "dark" | "light";
}) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const light = variant === "light";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, source }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus("success");
        setMessage(data.message ?? "You're on the list.");
        setEmail("");
        setName("");
      } else {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network hiccup. Please try again in a moment.");
    }
  }

  return (
    <div className="w-full max-w-xl">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`rounded-2xl border px-6 py-7 text-center ${
              light
                ? "border-ascend-gold-deep/40 bg-white/60"
                : "border-ascend-gold/30 bg-white/[0.04]"
            }`}
          >
            <div className="mb-3 text-2xl text-ascend-gold">✶</div>
            <p
              className={`font-fraunces text-xl leading-snug ${
                light ? "text-ascend-ink" : "text-ascend-cream"
              }`}
            >
              {message}
            </p>
            <p
              className={`mt-2 text-sm ${
                light ? "text-ascend-ink/60" : "text-ascend-cream/55"
              }`}
            >
              Watch your inbox — founding members hear from us first.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-3"
          >
            <input
              type="text"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="First name (optional)"
              className={`w-full rounded-full border px-5 py-3.5 text-base outline-none transition-colors placeholder:font-light focus:border-ascend-gold ${
                light
                  ? "border-ascend-ink/15 bg-white/70 text-ascend-ink placeholder:text-ascend-ink/40"
                  : "border-white/12 bg-white/[0.04] text-ascend-cream placeholder:text-ascend-cream/35"
              }`}
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className={`w-full flex-1 rounded-full border px-5 py-3.5 text-base outline-none transition-colors placeholder:font-light focus:border-ascend-gold ${
                  light
                    ? "border-ascend-ink/15 bg-white/70 text-ascend-ink placeholder:text-ascend-ink/40"
                    : "border-white/12 bg-white/[0.04] text-ascend-cream placeholder:text-ascend-cream/35"
                }`}
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="group relative shrink-0 overflow-hidden rounded-full bg-ascend-gold px-7 py-3.5 font-semibold text-ascend-ink transition-transform duration-200 hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-70"
              >
                <span className="relative z-10">
                  {status === "loading" ? "Joining…" : "Join the waitlist"}
                </span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </button>
            </div>
            {status === "error" && (
              <p className="px-2 text-sm text-ascend-rose">{message}</p>
            )}
            <p
              className={`px-2 text-xs ${
                light ? "text-ascend-ink/45" : "text-ascend-cream/40"
              }`}
            >
              No spam, ever. Just an early key to Ascendher and founding-member pricing.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
