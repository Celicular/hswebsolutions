"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaArrowDown, FaArrowRight } from "react-icons/fa";

const stripItems = [
  { value: "50%", label: "50% Advance", note: "Kickoff & architecture" },
  { value: "50%", label: "50% Final", note: "Approved launch delivery" },
  { value: "PDF", label: "Official PDF Invoices", note: "Issued per milestone" },
  { value: "PROP", label: "PROP Lookup", note: "Live proposal status" },
];

export default function BillingsHero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section ref={sectionRef} className="relative bg-[#05070c] text-white overflow-hidden">
      <div className="relative min-h-[56vh] lg:min-h-[64vh] pt-32 pb-16 flex flex-col justify-between overflow-hidden">
        <motion.div
          style={{ y: imgY, scale: imgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/images/redesign/stock-hardware.jpg"
            alt="Secure billing infrastructure"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070c] via-[#05070c]/88 to-[#05070c]/30" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#05070c] to-transparent" />
        </motion.div>

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-14 pt-6 sm:pt-10 lg:pt-14 pb-8">
          <div className="max-w-[820px]">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="text-[0.8rem] font-medium uppercase tracking-[0.16em] text-loud mb-5"
            >
              Client Billing Desk
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-display text-[clamp(2.8rem,5.4vw,5rem)] font-medium leading-[1.03] tracking-[-0.035em] text-white mb-6"
            >
              Payments, milestones &amp; <span className="text-loud">official invoices</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-[1.04rem] lg:text-[1.16rem] text-white/80 leading-relaxed max-w-[58ch] mb-9"
            >
              Track active proposals, complete verified milestone payments through Razorpay or direct bank transfer, and request accounting invoices anytime.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#track-proposal"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[0.94rem] font-semibold text-[#05070c] transition-colors hover:bg-loud hover:text-[#041009] no-underline"
              >
                <span>Track a proposal</span>
                <FaArrowDown className="text-[0.72rem]" />
              </a>
              <a
                href="#payment-methods"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/30 bg-[#05070c]/55 px-7 py-3.5 text-[0.94rem] font-medium text-white transition-colors hover:border-loud hover:text-loud no-underline"
              >
                <span>Payment methods</span>
                <FaArrowRight className="text-[0.72rem]" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/12 bg-[#05070c]">
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14 py-8 lg:py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stripItems.map((item, idx) => (
            <div
              key={item.label}
              className={idx > 0 ? "lg:border-l lg:border-white/12 lg:pl-10" : ""}
            >
              <p
                className={`font-display text-[2.2rem] sm:text-[2.7rem] lg:text-[3.1rem] font-medium leading-none tabular-nums ${
                  idx === 0 || idx === 1 ? "text-loud" : "text-white"
                }`}
              >
                {item.value}
              </p>
              <p className="text-[0.78rem] font-medium uppercase tracking-[0.11em] text-white/85 mt-2.5">
                {item.label}
              </p>
              <p className="text-[0.8rem] text-white/50 mt-1">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
