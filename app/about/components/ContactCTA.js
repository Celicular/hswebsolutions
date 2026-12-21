"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

export default function ContactCTA() {
  return (
    <section className="w-full bg-main-alt text-ink-main py-20 lg:py-28">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="relative min-h-[340px] lg:min-h-[380px] rounded-2xl overflow-hidden bg-[#05070c] text-white border border-white/10 p-10 sm:p-14 lg:p-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10"
        >
          <img
            src="/images/redesign/contact-card.jpg"
            alt="Dark emerald studio backdrop"
            className="absolute inset-0 h-full w-full object-cover opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070c]/92 via-[#05070c]/40 to-transparent" />

          <div className="relative z-10 max-w-[680px]">
            <p className="text-[0.8rem] font-medium uppercase tracking-[0.16em] text-loud mb-4">
              Work Together
            </p>
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white mb-5">
              Have a project idea worth shipping right?
            </h2>
            <p className="text-[1.04rem] sm:text-[1.1rem] leading-relaxed text-white/80 max-w-[54ch]">
              Start with our quick estimator and we will send back a clear scope, milestones, and honest pricing.
            </p>
          </div>

          <Link
            href="/contact"
            className="relative z-10 inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-[0.94rem] font-semibold text-[#05070c] transition-colors hover:bg-loud hover:text-[#041009] shrink-0 self-start lg:self-end no-underline"
          >
            <span>Start your estimate</span>
            <FaArrowRight className="text-[0.74rem]" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
