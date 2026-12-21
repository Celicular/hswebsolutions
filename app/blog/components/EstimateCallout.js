"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

export default function EstimateCallout() {
  return (
    <section className="w-full bg-main-alt border-t border-line py-20 lg:py-28">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl bg-[#05070c] text-white border border-white/10 min-h-[340px] lg:min-h-[400px] p-10 sm:p-14 lg:p-20 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10"
        >
          <img
            src="/images/redesign/contact-card.jpg"
            alt="Dark studio backdrop"
            className="absolute inset-0 h-full w-full object-cover opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070c]/92 via-[#05070c]/72 to-[#05070c]/25" />

          <div className="relative z-10 max-w-2xl">
            <p className="text-[0.8rem] font-medium uppercase tracking-[0.16em] text-loud mb-4">
              Start a Build
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white max-w-[18ch] mb-4">
              Want to turn these ideas into a working site?
            </h2>
            <p className="text-[1.04rem] lg:text-[1.1rem] text-white/80 leading-relaxed max-w-[48ch]">
              Request a free estimate — clear scope, honest timeline, reply within 24 hours.
            </p>
          </div>

          <Link
            href="/contact"
            className="relative z-10 inline-flex items-center justify-center gap-2.5 shrink-0 rounded-full bg-white px-8 py-4 text-[0.94rem] font-semibold text-[#05070c] transition-colors hover:bg-loud hover:text-[#041009] no-underline w-fit"
          >
            <span>Get free estimate</span>
            <FaArrowRight className="text-[0.74rem]" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
