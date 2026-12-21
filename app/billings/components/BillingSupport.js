"use client";

import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaClock } from "react-icons/fa";
import HydrateCard from "../../components/HydrateCard";

export default function BillingSupport() {
  return (
    <section className="w-full bg-main text-ink-main border-b border-line py-20 lg:py-32">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            06 / Billing Desk
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main max-w-[19ch] mb-5">
              Questions about an invoice or payment?
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[56ch]">
              Reach our desk directly during studio hours for payment confirmation or billing adjustments.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.25fr] gap-6 items-stretch">
          <HydrateCard variant="diagonal" index={0} delayStep={0.1} className="rounded-2xl overflow-hidden">
            <div className="h-full rounded-2xl bg-main-alt border border-line p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <span className="block font-mono text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-muted mb-6">
                Direct Contact Details
              </span>
              <p className="font-display text-[1.6rem] sm:text-[1.9rem] font-medium leading-snug text-ink-main mb-8">
                Fast manual verification for transfers, payment confirmation, and official PDF invoices.
              </p>
            </div>

            <div className="divide-y divide-line border-t border-b border-line">
              <div className="flex items-center gap-4 py-4">
                <FaClock className="text-loud shrink-0" />
                <span className="text-[0.96rem] text-ink-main font-medium">
                  Mon - Fri: 9 AM - 6 PM IST
                </span>
              </div>
              <a
                href="tel:+919942868093"
                className="flex items-center gap-4 py-4 text-ink-main hover:text-loud transition-colors no-underline"
              >
                <FaPhone className="text-loud shrink-0" />
                <span className="font-mono text-[0.96rem] font-medium">+91 9942868093</span>
              </a>
              <a
                href="mailto:hsg090907.jsr@gmail.com"
                className="flex items-center gap-4 py-4 text-ink-main hover:text-loud transition-colors no-underline break-all"
              >
                <FaEnvelope className="text-loud shrink-0" />
                <span className="text-[0.96rem] font-medium">hsg090907.jsr@gmail.com</span>
              </a>
            </div>
            </div>
          </HydrateCard>

          <HydrateCard variant="peel" index={1} delayStep={0.12} className="rounded-2xl overflow-hidden">
            <div className="relative h-full rounded-2xl overflow-hidden bg-[#05070c] text-white p-8 sm:p-12 lg:p-14 flex flex-col justify-between min-h-[380px] border border-white/10">
            <img
              src="/images/redesign/contact-card.jpg"
              alt="Dark emerald studio backdrop"
              className="absolute inset-0 h-full w-full object-cover opacity-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070c]/92 via-[#05070c]/30 to-transparent" />

            <div className="relative z-10 max-w-[520px]">
              <p className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-loud mb-5">
                Billing Support
              </p>
              <h3 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.06] text-white mb-4">
                Need confirmation on a transfer?
              </h3>
              <p className="text-[1rem] text-white/80 leading-relaxed max-w-[42ch]">
                Send your UTR number or proposal ID and our team will update your proposal status and issue your official PDF receipt.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3.5 pt-10 mt-8 border-t border-white/15">
              <a
                href="mailto:hsg090907.jsr@gmail.com"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white hover:bg-loud text-[#05070c] hover:text-[#041009] text-[0.94rem] font-semibold transition-colors no-underline"
              >
                <FaEnvelope className="text-xs" />
                <span>Email Billing</span>
              </a>
              <a
                href="tel:+919942868093"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-white/30 bg-[#05070c]/55 hover:border-loud hover:text-loud text-white text-[0.94rem] font-medium transition-colors no-underline"
              >
                <FaPhone className="text-xs" />
                <span>Call Now</span>
              </a>
            </div>
            </div>
          </HydrateCard>
        </div>
      </div>
    </section>
  );
}
