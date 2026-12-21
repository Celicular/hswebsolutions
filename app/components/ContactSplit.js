"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

export default function ContactSplit() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "Web Development", message: "" });
  const splitRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: splitRef,
    offset: ["start end", "center center"],
  });

  const formY = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const cardY = useTransform(scrollYProgress, [0, 1], [-22, 0]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const qs = new URLSearchParams({
      name: form.name,
      email: form.email,
      mobile: form.phone,
      service: form.service,
    }).toString();
    router.push(`/contact?${qs}`);
  };

  return (
    <section className="w-full bg-main text-ink-main py-24 lg:py-36 overflow-x-clip">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            Contact
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main max-w-[18ch] mb-4">
              Talk to our team.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[52ch]">
              Share a few quick details and we will reply with scope, timeline, and pricing within 24 hours.
            </p>
          </motion.div>
        </div>

        <div ref={splitRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.form
            onSubmit={handleSubmit}
            style={{ y: formY }}
            className="rounded-2xl border border-line bg-main-alt p-8 sm:p-12 lg:p-14 flex flex-col gap-6 will-change-transform"
          >
            <h3 className="font-display text-[1.6rem] sm:text-[1.9rem] font-medium text-ink-main">
              How can we help you?
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="home-name" className="text-[0.82rem] font-medium text-ink-muted">
                  Full name
                </label>
                <input
                  id="home-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="rounded-xl border border-line-strong bg-main px-4 py-3.5 text-[0.98rem] text-ink-main focus:outline-none focus:border-loud"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="home-email" className="text-[0.82rem] font-medium text-ink-muted">
                  Email address
                </label>
                <input
                  id="home-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="rounded-xl border border-line-strong bg-main px-4 py-3.5 text-[0.98rem] text-ink-main focus:outline-none focus:border-loud"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="home-phone" className="text-[0.82rem] font-medium text-ink-muted">
                  Phone number
                </label>
                <input
                  id="home-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="10-digit number"
                  className="rounded-xl border border-line-strong bg-main px-4 py-3.5 text-[0.98rem] text-ink-main focus:outline-none focus:border-loud"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="home-service" className="text-[0.82rem] font-medium text-ink-muted">
                  Service needed
                </label>
                <select
                  id="home-service"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="rounded-xl border border-line-strong bg-main px-4 py-3.5 text-[0.98rem] text-ink-main focus:outline-none focus:border-loud"
                >
                  <option>Web Development</option>
                  <option>E-Commerce Store</option>
                  <option>UI / UX Redesign</option>
                  <option>Google Ads &amp; SEO</option>
                  <option>Hosting &amp; Care</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="home-msg" className="text-[0.82rem] font-medium text-ink-muted">
                Project summary
              </label>
              <textarea
                id="home-msg"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us briefly about your business and timeline..."
                className="rounded-xl border border-line-strong bg-main px-4 py-3.5 text-[0.98rem] text-ink-main focus:outline-none focus:border-loud resize-y"
              />
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex w-fit items-center gap-2.5 rounded-full bg-[#05070c] px-8 py-3.5 text-[0.92rem] font-semibold text-white transition-colors hover:bg-loud hover:text-[#041009]"
            >
              <span>Continue to estimate</span>
              <FaArrowRight className="text-[0.74rem]" />
            </button>
          </motion.form>

          <motion.div
            style={{ y: cardY, scale: cardScale }}
            className="relative rounded-2xl overflow-hidden bg-[#05070c] text-white p-10 sm:p-12 lg:p-14 flex flex-col justify-between min-h-[540px] border border-white/10 will-change-transform"
          >
            <motion.img
              style={{ y: bgY, scale: 1.16 }}
              src="/images/redesign/contact-card.jpg"
              alt="Dark studio backdrop"
              className="absolute inset-0 h-full w-full object-cover opacity-95 will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070c]/92 via-[#05070c]/30 to-transparent" />

            <div className="relative z-10">
              <h3 className="font-display text-[clamp(2.4rem,4.2vw,3.65rem)] font-medium leading-[1.06] text-white">
                Ready to get started?
              </h3>
              <p className="text-[1.04rem] text-white/80 mt-4 max-w-[36ch]">
                Reach our studio directly during business hours or launch our guided estimator anytime.
              </p>
            </div>

            <div className="relative z-10 flex flex-col gap-5 pt-10 border-t border-white/15 text-[1rem]">
              <a href="tel:+919942868093" className="inline-flex items-center gap-4 text-white/95 hover:text-loud no-underline">
                <FaPhone className="text-loud shrink-0" />
                <span>+91 9942868093</span>
              </a>
              <a href="mailto:hsg090907.jsr@gmail.com" className="inline-flex items-center gap-4 text-white/95 hover:text-loud no-underline">
                <FaEnvelope className="text-loud shrink-0" />
                <span>hsg090907.jsr@gmail.com</span>
              </a>
              <div className="inline-flex items-center gap-4 text-white/80">
                <FaMapMarkerAlt className="text-loud shrink-0" />
                <span>Adityapur, Jamshedpur, Jharkhand 831013</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
