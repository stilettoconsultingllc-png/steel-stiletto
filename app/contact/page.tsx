"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    setSubmitted(true);
  };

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
              Let&apos;s Talk
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Start the Conversation
            </h1>
            <p className="text-white/60 text-xl max-w-2xl mx-auto leading-relaxed">
              Fill out the form below or call us directly. We respond to all
              inquiries within one business day — usually faster.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-3"
            >
              <h2 className="text-3xl font-bold text-navy mb-2">
                Book a Free Discovery Call
              </h2>
              <p className="text-navy/50 mb-8">
                Tell us where you are and what you&apos;re trying to fix. We&apos;ll come
                back with a real answer, not a sales pitch.
              </p>

              {submitted ? (
                <div className="bg-brown/10 border border-brown/30 rounded-xl p-10 text-center">
                  <div className="text-5xl mb-4">✓</div>
                  <h3 className="text-2xl font-bold text-navy mb-3">
                    Got It — We&apos;ll Be in Touch
                  </h3>
                  <p className="text-navy/60">
                    Expect a response within one business day. If it&apos;s urgent,
                    call us directly at{" "}
                    <a
                      href="tel:8039454013"
                      className="text-brown font-bold hover:underline"
                    >
                      803-945-4013
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-bold text-navy mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown/40 focus:border-brown text-navy placeholder-navy/30 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-bold text-navy mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(803) 555-0100"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown/40 focus:border-brown text-navy placeholder-navy/30 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-bold text-navy mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@yourcompany.com"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown/40 focus:border-brown text-navy placeholder-navy/30 transition-all"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-bold text-navy mb-2"
                    >
                      Tell Us About Your Business *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="What type of contracting do you do? What's the biggest problem you're trying to solve right now?"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown/40 focus:border-brown text-navy placeholder-navy/30 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-brown text-white font-bold text-lg rounded-lg hover:bg-brown/80 transition-all duration-200 hover:scale-[1.02]"
                  >
                    Send My Message
                  </button>
                  <p className="text-navy/30 text-xs text-center">
                    We respect your privacy. Your information is never shared
                    or sold.
                  </p>
                </form>
              )}
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h3 className="text-xl font-bold text-navy mb-6">
                  Contact Information
                </h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-brown/10 rounded-lg flex items-center justify-center text-brown flex-shrink-0">
                      📞
                    </div>
                    <div>
                      <div className="font-bold text-navy text-sm mb-1">
                        Phone
                      </div>
                      <a
                        href="tel:8039454013"
                        className="text-navy/60 hover:text-brown transition-colors"
                      >
                        803-945-4013
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-brown/10 rounded-lg flex items-center justify-center text-brown flex-shrink-0">
                      ✉️
                    </div>
                    <div>
                      <div className="font-bold text-navy text-sm mb-1">
                        Email
                      </div>
                      <a
                        href="mailto:hello@steelandstilettoconsulting.com"
                        className="text-navy/60 hover:text-brown transition-colors break-all"
                      >
                        hello@steelandstilettoconsulting.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-brown/10 rounded-lg flex items-center justify-center text-brown flex-shrink-0">
                      📍
                    </div>
                    <div>
                      <div className="font-bold text-navy text-sm mb-1">
                        Address
                      </div>
                      <address className="text-navy/60 not-italic leading-relaxed">
                        1303 Main St, Suite 313
                        <br />
                        Newberry, SC 29108
                      </address>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-brown/10 rounded-lg flex items-center justify-center text-brown flex-shrink-0">
                      🌐
                    </div>
                    <div>
                      <div className="font-bold text-navy text-sm mb-1">
                        Website
                      </div>
                      <a
                        href="https://steelandstilettoconsulting.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-navy/60 hover:text-brown transition-colors"
                      >
                        steelandstilettoconsulting.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-navy rounded-xl p-8 text-white">
                <h4 className="font-bold text-white mb-3">
                  What to Expect
                </h4>
                <ul className="space-y-3 text-white/60 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-brown">1.</span>
                    <span>
                      We review your message and look at your business type
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brown">2.</span>
                    <span>
                      We respond within one business day with a few
                      qualifying questions
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brown">3.</span>
                    <span>
                      We schedule a 30-minute discovery call (no charge)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brown">4.</span>
                    <span>
                      We give you a straight recommendation — not a
                      sales pitch
                    </span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
