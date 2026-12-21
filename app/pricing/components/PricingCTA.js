"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const PricingCTA = () => {
  return (
    <section className="w-full bg-main text-ink-main py-20 lg:py-32 border-b border-line">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-2xl bg-[#05070c] text-white border border-white/10 px-8 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20"
        >
          <img
            src="/images/redesign/contact-card.jpg"
            alt="Dark emerald studio backdrop"
            className="absolute inset-0 h-full w-full object-cover opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070c]/90 via-[#05070c]/32 to-transparent" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-[660px]">
              <p className="text-[0.8rem] font-medium uppercase tracking-[0.16em] text-loud mb-5">
                Custom Scope
              </p>
              <h2 className="font-display text-[clamp(2.1rem,4vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.032em] text-white mb-5">
                Need a tailored package combining app, hosting &amp; ads?
              </h2>
              <p className="text-[1.05rem] lg:text-[1.12rem] text-white/80 leading-relaxed max-w-[54ch]">
                Send us your checklist and we will put together a clear milestone proposal.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-loud hover:bg-loud-hover text-[#041009] text-[0.94rem] font-semibold transition-colors no-underline"
              >
                <span>Request Detailed Quote</span>
                <FaArrowRight className="text-[0.74rem]" />
              </Link>
              <a
                href="#hosting-plans"
                className="inline-flex items-center justify-center px-7 py-4 rounded-full border border-white/30 bg-[#05070c]/50 text-white text-[0.94rem] font-medium hover:border-loud hover:text-loud transition-colors no-underline"
              >
                Back to Hosting
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingCTA;
